
import os
import torch
from torch.utils.data import DataLoader, random_split

from dataset_loader import BrainMRIDataset
from unet_model import UNet


PROJECT_DIR = os.path.dirname(os.path.abspath(__file__))

TRAIN_IMAGE_DIR = os.path.join(
    PROJECT_DIR, "dataset", "segmentation_task",
    "train", "images"
)

TRAIN_MASK_DIR = os.path.join(
    PROJECT_DIR, "dataset", "segmentation_task",
    "train", "masks"
)

MODEL_PATHS = [
    "unet_best_v3.pth",
    "unet_best_v3_resumed.pth"
]

IMAGE_SIZE = 256
BATCH_SIZE = 2
SEED = 42
DEVICE = torch.device("cpu")


def calculate_dice(predictions, targets):

    predictions = (torch.sigmoid(predictions) >= 0.5).float()

    predictions = predictions.view(predictions.size(0), -1)
    targets = targets.view(targets.size(0), -1)

    intersection = (predictions * targets).sum(dim=1)

    denominator = predictions.sum(dim=1) + targets.sum(dim=1)

    dice = (2.0 * intersection + 1e-7) / (
        denominator + 1e-7
    )

    return dice.mean().item()


def evaluate(model_path, loader):

    model = UNet().to(DEVICE)

    state_dict = torch.load(
        os.path.join(PROJECT_DIR, model_path),
        map_location=DEVICE,
        weights_only=True
    )

    model.load_state_dict(state_dict)
    model.eval()

    total_dice = 0.0
    total_images = 0

    with torch.no_grad():

        for images, masks in loader:

            images = images.to(DEVICE)
            masks = masks.to(DEVICE)

            outputs = model(images)

            batch_dice = calculate_dice(outputs, masks)

            total_dice += batch_dice * images.size(0)
            total_images += images.size(0)

    return total_dice / total_images


def main():

    print("\nNEUROSCAN AI - V3 MODEL COMPARISON")
    print("=" * 45)

    dataset = BrainMRIDataset(
        TRAIN_IMAGE_DIR,
        TRAIN_MASK_DIR,
        image_size=IMAGE_SIZE
    )

    train_size = int(len(dataset) * 0.8)
    val_size = len(dataset) - train_size

    _, validation_dataset = random_split(
        dataset,
        [train_size, val_size],
        generator=torch.Generator().manual_seed(SEED)
    )

    loader = DataLoader(
        validation_dataset,
        batch_size=BATCH_SIZE,
        shuffle=False,
        num_workers=0
    )

    print("Validation Images:", len(validation_dataset))

    for model_path in MODEL_PATHS:

        full_path = os.path.join(PROJECT_DIR, model_path)

        if not os.path.exists(full_path):
            print("Model not found:", model_path)
            continue

        score = evaluate(model_path, loader)

        print("\nModel:", model_path)
        print("Mean Validation Dice:", round(score, 4))
        print("Dice Percentage:", round(score * 100, 2), "%")

    print("\nComparison Completed!")


if __name__ == "__main__":
    main()
