
import torch
import numpy as np

from unet_model import UNet
from dataset_loader import BrainMRIDataset

device = torch.device("cpu")

print("Loading NeuroScan AI...")

model = UNet().to(device)

checkpoint = torch.load(
    "unet_best_v2.pth",
    map_location=device,
    weights_only=True
)

model.load_state_dict(checkpoint)
model.eval()

dataset = BrainMRIDataset(
    "dataset/segmentation_task/test/images",
    "dataset/segmentation_task/test/masks"
)

print("\nEvaluating first 10 test images")
print("-" * 75)

all_dice = []
all_iou = []

for index in range(10):

    image, actual_mask = dataset[index]

    image = image.unsqueeze(0).to(device)

    with torch.no_grad():
        logits = model(image)
        probability = torch.sigmoid(logits)
        prediction = (probability >= 0.5).float()

    pred = prediction.squeeze().cpu().numpy() > 0
    actual = actual_mask.squeeze().numpy() > 0

    intersection = np.logical_and(pred, actual).sum()
    union = np.logical_or(pred, actual).sum()

    dice = (2 * intersection) / (
        pred.sum() + actual.sum() + 1e-8
    )

    iou = intersection / (union + 1e-8)

    all_dice.append(dice)
    all_iou.append(iou)

    print(
        f"Image {index}: "
        f"Dice={dice:.4f}, "
        f"IoU={iou:.4f}, "
        f"Predicted={pred.sum()}, "
        f"Actual={actual.sum()}"
    )

print("\nSUMMARY")
print("-" * 40)
print("Mean Dice:", round(float(np.mean(all_dice)), 4))
print("Mean IoU:", round(float(np.mean(all_iou)), 4))
print("Maximum Dice:", round(float(np.max(all_dice)), 4))
print("Minimum Dice:", round(float(np.min(all_dice)), 4))

print("\nDIAGNOSTICS COMPLETED")
