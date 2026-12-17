
import torch
import torch.nn as nn
from torch.utils.data import DataLoader, random_split, Subset
from dataset_loader import BrainMRIDataset, IMAGE_DIR, MASK_DIR
from unet_model import UNet

# Configuration
IMAGE_SIZE = 256
BATCH_SIZE = 2
EPOCHS = 1
PILOT_SAMPLES = 200
LEARNING_RATE = 0.001

device = torch.device("cpu")

print("Device:", device)

# Load dataset
dataset = BrainMRIDataset(
    IMAGE_DIR,
    MASK_DIR,
    image_size=IMAGE_SIZE
)

# Pilot subset
if len(dataset) < PILOT_SAMPLES:
    raise ValueError("Not enough training images!")

pilot_dataset = Subset(dataset, range(PILOT_SAMPLES))

train_size = 160
val_size = 40

train_dataset, val_dataset = random_split(
    pilot_dataset,
    [train_size, val_size],
    generator=torch.Generator().manual_seed(42)
)

train_loader = DataLoader(
    train_dataset,
    batch_size=BATCH_SIZE,
    shuffle=True,
    num_workers=0
)

val_loader = DataLoader(
    val_dataset,
    batch_size=BATCH_SIZE,
    shuffle=False,
    num_workers=0
)

print("Training images:", len(train_dataset))
print("Validation images:", len(val_dataset))

# Create U-Net
model = UNet().to(device)

# Loss functions
bce_loss = nn.BCEWithLogitsLoss()

def dice_loss(predictions, targets):

    predictions = torch.sigmoid(predictions)

    smooth = 1e-6

    intersection = (predictions * targets).sum(
        dim=(1, 2, 3)
    )

    total = predictions.sum(dim=(1, 2, 3)) + targets.sum(
        dim=(1, 2, 3)
    )

    dice = (2 * intersection + smooth) / (total + smooth)

    return 1 - dice.mean()


def combined_loss(predictions, targets):

    return (
        bce_loss(predictions, targets)
        + dice_loss(predictions, targets)
    )


optimizer = torch.optim.Adam(
    model.parameters(),
    lr=LEARNING_RATE
)

# Training
for epoch in range(EPOCHS):

    model.train()
    total_train_loss = 0.0

    print("\nStarting Epoch:", epoch + 1)

    for batch_index, (images, masks) in enumerate(train_loader):

        images = images.to(device)
        masks = masks.to(device)

        optimizer.zero_grad()

        predictions = model(images)

        loss = combined_loss(predictions, masks)

        loss.backward()
        optimizer.step()

        total_train_loss += loss.item()

        if (batch_index + 1) % 10 == 0:
            print(
                f"Batch {batch_index + 1}/{len(train_loader)} "
                f"Loss: {loss.item():.4f}"
            )

    average_train_loss = total_train_loss / len(train_loader)

    # Validation
    model.eval()
    total_val_loss = 0.0
    total_dice = 0.0

    with torch.no_grad():

        for images, masks in val_loader:

            images = images.to(device)
            masks = masks.to(device)

            predictions = model(images)

            loss = combined_loss(predictions, masks)

            probabilities = torch.sigmoid(predictions)
            predicted_masks = (probabilities >= 0.5).float()

            intersection = (predicted_masks * masks).sum(
                dim=(1, 2, 3)
            )

            denominator = predicted_masks.sum(
                dim=(1, 2, 3)
            ) + masks.sum(dim=(1, 2, 3))

            dice = (
                2 * intersection + 1e-6
            ) / (denominator + 1e-6)

            total_val_loss += loss.item()
            total_dice += dice.mean().item()

    average_val_loss = total_val_loss / len(val_loader)
    average_dice = total_dice / len(val_loader)

    print("\nEpoch:", epoch + 1)
    print("Training Loss:", round(average_train_loss, 4))
    print("Validation Loss:", round(average_val_loss, 4))
    print("Validation Dice Score:", round(average_dice, 4))

# Save pilot model
torch.save(
    model.state_dict(),
    "unet_pilot.pth"
)

print("\nPILOT TRAINING COMPLETED!")
print("Model saved as unet_pilot.pth")
