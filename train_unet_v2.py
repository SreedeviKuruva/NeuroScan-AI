
import torch
import numpy as np
from torch.utils.data import DataLoader, Subset, random_split
from torch import nn, optim

from dataset_loader import BrainMRIDataset, IMAGE_DIR, MASK_DIR
from unet_model import UNet

# Configuration
DEVICE = torch.device("cpu")
BATCH_SIZE = 2
EPOCHS = 5
LEARNING_RATE = 0.0005
IMAGE_SIZE = 256
TRAIN_COUNT = 400
SEED = 42

torch.manual_seed(SEED)
np.random.seed(SEED)

# Dataset
dataset = BrainMRIDataset(
    IMAGE_DIR,
    MASK_DIR,
    image_size=IMAGE_SIZE
)

# Use first 400 images for this training experiment
subset = Subset(dataset, range(TRAIN_COUNT))

train_size = 320
val_size = 80

train_dataset, val_dataset = random_split(
    subset,
    [train_size, val_size],
    generator=torch.Generator().manual_seed(SEED)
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

print("Device:", DEVICE)
print("Training Images:", len(train_dataset))
print("Validation Images:", len(val_dataset))

# Model
model = UNet().to(DEVICE)

# Combined BCE + Dice Loss
bce_loss = nn.BCEWithLogitsLoss()

def dice_loss(logits, targets):
    probabilities = torch.sigmoid(logits)

    intersection = (probabilities * targets).sum(
        dim=(1, 2, 3)
    )

    denominator = (
        probabilities.sum(dim=(1, 2, 3))
        + targets.sum(dim=(1, 2, 3))
    )

    dice = (2 * intersection + 1e-6) / (
        denominator + 1e-6
    )

    return 1 - dice.mean()

optimizer = optim.Adam(
    model.parameters(),
    lr=LEARNING_RATE
)

best_dice = -1.0

# Training
for epoch in range(EPOCHS):

    model.train()
    total_train_loss = 0.0

    for images, masks in train_loader:

        images = images.to(DEVICE)
        masks = masks.to(DEVICE)

        optimizer.zero_grad()

        outputs = model(images)

        loss = (
            bce_loss(outputs, masks)
            + dice_loss(outputs, masks)
        )

        loss.backward()
        optimizer.step()

        total_train_loss += loss.item()

    average_train_loss = (
        total_train_loss / len(train_loader)
    )

    # Validation
    model.eval()

    total_val_loss = 0.0
    dice_scores = []

    with torch.no_grad():

        for images, masks in val_loader:

            images = images.to(DEVICE)
            masks = masks.to(DEVICE)

            outputs = model(images)

            loss = (
                bce_loss(outputs, masks)
                + dice_loss(outputs, masks)
            )

            total_val_loss += loss.item()

            predictions = (
                torch.sigmoid(outputs) >= 0.5
            ).float()

            for i in range(images.size(0)):

                pred = predictions[i]
                target = masks[i]

                intersection = (pred * target).sum().item()

                dice = (
                    2 * intersection + 1e-6
                ) / (
                    pred.sum().item()
                    + target.sum().item()
                    + 1e-6
                )

                dice_scores.append(dice)

    average_val_loss = total_val_loss / len(val_loader)
    average_dice = float(np.mean(dice_scores))

    print("\nEpoch:", epoch + 1, "/", EPOCHS)
    print("Training Loss:", round(average_train_loss, 4))
    print("Validation Loss:", round(average_val_loss, 4))
    print("Validation Dice:", round(average_dice, 4))
    print("Validation Dice %:", round(average_dice * 100, 2))

    if average_dice > best_dice:

        best_dice = average_dice

        torch.save(
            model.state_dict(),
            "unet_best_v2.pth"
        )

        print("Best model saved!")

print("\nPHASE 2 TRAINING COMPLETED")
print("Best Validation Dice:", round(best_dice, 4))
print("Best model: unet_best_v2.pth")
