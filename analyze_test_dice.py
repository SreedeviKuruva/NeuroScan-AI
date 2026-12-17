
import os
import torch
import numpy as np
import pandas as pd
from torch.utils.data import DataLoader

from dataset_loader import BrainMRIDataset
from unet_model import UNet

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

IMAGE_DIR = os.path.join(
    BASE_DIR, "dataset", "segmentation_task", "test", "images"
)

MASK_DIR = os.path.join(
    BASE_DIR, "dataset", "segmentation_task", "test", "masks"
)

MODEL_PATH = os.path.join(
    BASE_DIR, "unet_best_v3_resumed.pth"
)

DEVICE = torch.device("cpu")
THRESHOLD = 0.5

dataset = BrainMRIDataset(
    IMAGE_DIR,
    MASK_DIR,
    image_size=256
)

loader = DataLoader(
    dataset,
    batch_size=2,
    shuffle=False,
    num_workers=0
)

model = UNet().to(DEVICE)

state = torch.load(
    MODEL_PATH,
    map_location=DEVICE,
    weights_only=True
)

model.load_state_dict(state)
model.eval()

results = []

with torch.no_grad():
    for batch_index, (images, masks) in enumerate(loader):

        outputs = model(images.to(DEVICE))

        predictions = (
            torch.sigmoid(outputs) >= THRESHOLD
        ).float()

        predictions = predictions.view(
            predictions.size(0), -1
        )

        targets = masks.view(
            masks.size(0), -1
        )

        intersection = (predictions * targets).sum(dim=1)

        denominator = (
            predictions.sum(dim=1) + targets.sum(dim=1)
        )

        dice = (
            2 * intersection + 1e-7
        ) / (denominator + 1e-7)

        for i in range(len(dice)):
            image_index = batch_index * 2 + i

            image_path = dataset.image_files[image_index]

            results.append({
                "image": os.path.basename(image_path),
                "dice": float(dice[i].item())
            })

        if (batch_index + 1) % 50 == 0:
            print(f"Processed: {(batch_index + 1) * 2}/{len(dataset)}")

df = pd.DataFrame(results)

df = df.sort_values("dice")

output_path = os.path.join(
    BASE_DIR, "test_dice_analysis.csv"
)

df.to_csv(output_path, index=False)

print("\nTEST DICE ANALYSIS")
print("=" * 40)

print("\nLowest 20 Dice Images:")
print(df.head(20).to_string(index=False))

print("\nHighest 20 Dice Images:")
print(df.tail(20).sort_values(
    "dice", ascending=False
).to_string(index=False))

print("\nZero Dice Images:", (df["dice"] == 0).sum())

print("\nCSV saved:", output_path)
