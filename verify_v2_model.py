
import torch
import numpy as np
from PIL import Image
from pathlib import Path

from unet_model import UNet
from dataset_loader import BrainMRIDataset

print("=" * 50)
print("NEUROSCAN AI - V2 MODEL VERIFICATION")
print("=" * 50)

MODEL_PATH = "unet_best_v2.pth"

device = torch.device("cpu")

# Load model architecture
model = UNet().to(device)

# Load saved weights
checkpoint = torch.load(
    MODEL_PATH,
    map_location=device,
    weights_only=True
)

model.load_state_dict(checkpoint)
model.eval()

print("\nModel loaded successfully!")

# Load test dataset
dataset = BrainMRIDataset(
    "dataset/segmentation_task/test/images",
    "dataset/segmentation_task/test/masks"
)

print("Test images available:", len(dataset))

# Get one real test sample
image, actual_mask = dataset[0]

image = image.unsqueeze(0).to(device)

# Generate prediction
with torch.no_grad():
    logits = model(image)
    probability = torch.sigmoid(logits)
    prediction = (probability >= 0.5).float()

pred = prediction.squeeze().cpu().numpy()
actual = actual_mask.squeeze().cpu().numpy()

intersection = np.logical_and(pred > 0, actual > 0).sum()
union = np.logical_or(pred > 0, actual > 0).sum()

dice = (2 * intersection) / (
    pred.sum() + actual.sum() + 1e-8
)

iou = intersection / (union + 1e-8)

print("\nPREDICTION RESULTS")
print("-" * 30)
print("Image shape:", tuple(image.shape))
print("Prediction pixels:", int(pred.sum()))
print("Actual mask pixels:", int(actual.sum()))
print("Prediction probability min:",
      float(probability.min()))
print("Prediction probability max:",
      float(probability.max()))
print("Sample Dice:", round(float(dice), 4))
print("Sample IoU:", round(float(iou), 4))

print("\nV2 MODEL VERIFICATION COMPLETED")
