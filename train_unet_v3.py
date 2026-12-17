


import os
import time
import torch
import torch.nn as nn
from torch.utils.data import DataLoader, random_split

from dataset_loader import BrainMRIDataset
from unet_model import UNet


# -----------------------------------
# 1. CONFIGURATION
# -----------------------------------

PROJECT_DIR = os.path.dirname(os.path.abspath(__file__))

IMAGE_DIR = os.path.join(
    PROJECT_DIR, "dataset", "segmentation_task", "train", "images"
)

MASK_DIR = os.path.join(
    PROJECT_DIR, "dataset", "segmentation_task", "train", "masks"
)

IMAGE_SIZE = 256
BATCH_SIZE = 2
EPOCHS = 20
LEARNING_RATE = 0.0003
SEED = 42

DEVICE = torch.device("cpu")

BEST_MODEL_PATH = os.path.join(
    PROJECT_DIR, "unet_best_v3.pth"
)

LATEST_MODEL_PATH = os.path.join(
    PROJECT_DIR, "unet_v3_latest.pth"
)

# IMPORTANT: Use the verified Epoch 14 checkpoint
CHECKPOINT_PATH = LATEST_MODEL_PATH

RESUMED_BEST_MODEL_PATH = os.path.join(
    PROJECT_DIR, "unet_best_v3_resumed.pth"
)


# -----------------------------------
# 2. DICE SCORE
# -----------------------------------

def calculate_dice(predictions, targets):

    predictions = (torch.sigmoid(predictions) >= 0.5).float()

    predictions = predictions.view(predictions.size(0), -1)
    targets = targets.view(targets.size(0), -1)

    intersection = (predictions * targets).sum(dim=1)

    denominator = predictions.sum(dim=1) + targets.sum(dim=1)

    dice = (2.0 * intersection + 1e-7) / (denominator + 1e-7)

    return dice.mean().item()


# -----------------------------------
# 3. TRAINING FUNCTION
# -----------------------------------

def train_one_epoch(model, loader, optimizer, criterion):

    model.train()
    total_loss = 0.0

    for images, masks in loader:

        images = images.to(DEVICE)
        masks = masks.to(DEVICE)

        optimizer.zero_grad()

        outputs = model(images)

        if outputs.shape != masks.shape:
            raise ValueError(
                f"Output shape {outputs.shape} does not match "
                f"mask shape {masks.shape}"
            )

        bce_loss = criterion(outputs, masks)

        probabilities = torch.sigmoid(outputs)

        intersection = (probabilities * masks).sum(
            dim=(1, 2, 3)
        )

        union = probabilities.sum(
            dim=(1, 2, 3)
        ) + masks.sum(dim=(1, 2, 3))

        dice_loss = 1 - (
            (2 * intersection + 1e-7) / (union + 1e-7)
        ).mean()

        loss = bce_loss + dice_loss

        loss.backward()
        optimizer.step()

        total_loss += loss.item()

    return total_loss / len(loader)


# -----------------------------------
# 4. VALIDATION FUNCTION
# -----------------------------------

def validate_model(model, loader, criterion):

    model.eval()

    total_loss = 0.0
    total_dice = 0.0
    total_images = 0

    with torch.no_grad():

        for images, masks in loader:

            images = images.to(DEVICE)
            masks = masks.to(DEVICE)

            outputs = model(images)

            bce_loss = criterion(outputs, masks)

            probabilities = torch.sigmoid(outputs)

            intersection = (probabilities * masks).sum(
                dim=(1, 2, 3)
            )

            union = probabilities.sum(
                dim=(1, 2, 3)
            ) + masks.sum(dim=(1, 2, 3))

            dice_loss = 1 - (
                (2 * intersection + 1e-7) / (union + 1e-7)
            ).mean()

            loss = bce_loss + dice_loss

            batch_size = images.size(0)

            total_loss += loss.item() * batch_size

            batch_dice = calculate_dice(outputs, masks)

            total_dice += batch_dice * batch_size

            total_images += batch_size

    return (
        total_loss / total_images,
        total_dice / total_images
    )


# -----------------------------------
# 5. MAIN TRAINING PROCESS
# -----------------------------------

def main():

    print("\nNEUROSCAN AI - V3 RESUME TRAINING")
    print("=" * 45)

    torch.manual_seed(SEED)

    print("Device:", DEVICE)
    print("Checkpoint:", CHECKPOINT_PATH)

    # -----------------------------------
    # LOAD DATASET
    # -----------------------------------

    print("\nLoading dataset...")

    dataset = BrainMRIDataset(
        IMAGE_DIR,
        MASK_DIR,
        image_size=IMAGE_SIZE
    )

    total_images = len(dataset)

    train_size = int(total_images * 0.8)
    validation_size = total_images - train_size

    train_dataset, validation_dataset = random_split(
        dataset,
        [train_size, validation_size],
        generator=torch.Generator().manual_seed(SEED)
    )

    print("Total Images:", total_images)
    print("Training Images:", len(train_dataset))
    print("Validation Images:", len(validation_dataset))

    train_loader = DataLoader(
        train_dataset,
        batch_size=BATCH_SIZE,
        shuffle=True,
        num_workers=0
    )

    validation_loader = DataLoader(
        validation_dataset,
        batch_size=BATCH_SIZE,
        shuffle=False,
        num_workers=0
    )

    # -----------------------------------
    # CREATE MODEL
    # -----------------------------------

    print("\nCreating U-Net model...")

    model = UNet().to(DEVICE)

    criterion = nn.BCEWithLogitsLoss()

    optimizer = torch.optim.Adam(
        model.parameters(),
        lr=LEARNING_RATE
    )

    # -----------------------------------
    # LOAD CHECKPOINT
    # -----------------------------------

    print("\nLoading checkpoint...")

    if not os.path.exists(CHECKPOINT_PATH):
        raise FileNotFoundError(
            f"Checkpoint not found: {CHECKPOINT_PATH}"
        )

    checkpoint = torch.load(
        CHECKPOINT_PATH,
        map_location=DEVICE,
        weights_only=True
    )

    required_keys = [
        "epoch",
        "model_state_dict",
        "optimizer_state_dict",
        "validation_dice"
    ]

    for key in required_keys:
        if key not in checkpoint:
            raise KeyError(
                f"Checkpoint is missing required key: {key}"
            )

    model.load_state_dict(
        checkpoint["model_state_dict"]
    )

    optimizer.load_state_dict(
        checkpoint["optimizer_state_dict"]
    )

    start_epoch = int(checkpoint["epoch"])

    best_dice = float(checkpoint["validation_dice"])

    print("\nCheckpoint loaded successfully!")

    print("Previous completed epoch:", start_epoch)
    print("Previous Validation Dice:", best_dice)

    if start_epoch >= EPOCHS:
        print("Training already completed.")
        return

    print("Resuming from Epoch:", start_epoch + 1)

    # -----------------------------------
    # TRAINING LOOP
    # -----------------------------------

    for epoch in range(start_epoch, EPOCHS):

        start_time = time.time()

        train_loss = train_one_epoch(
            model,
            train_loader,
            optimizer,
            criterion
        )

        validation_loss, validation_dice = validate_model(
            model,
            validation_loader,
            criterion
        )

        epoch_time = time.time() - start_time

        print("\n" + "-" * 45)

        print(f"Epoch {epoch + 1}/{EPOCHS}")
        print(f"Training Loss: {train_loss:.4f}")
        print(f"Validation Loss: {validation_loss:.4f}")
        print(f"Validation Dice: {validation_dice:.4f}")
        print(f"Time: {epoch_time / 60:.2f} minutes")

        # Save latest checkpoint
        torch.save(
            {
                "epoch": epoch + 1,
                "model_state_dict": model.state_dict(),
                "optimizer_state_dict": optimizer.state_dict(),
                "validation_dice": validation_dice
            },
            LATEST_MODEL_PATH
        )

        print("Latest checkpoint saved!")

        # Save best resumed model
        if validation_dice > best_dice:

            best_dice = validation_dice

            torch.save(
                model.state_dict(),
                RESUMED_BEST_MODEL_PATH
            )

            print("Best resumed V3 model saved!")

    # -----------------------------------
    # TRAINING COMPLETED
    # -----------------------------------

    print("\n" + "=" * 45)

    print("V3 TRAINING COMPLETED!")

    print("Best Validation Dice:", round(best_dice, 4))

    print("Best Model:", RESUMED_BEST_MODEL_PATH)

    print("Latest Checkpoint:", LATEST_MODEL_PATH)


if __name__ == "__main__":
    main()
