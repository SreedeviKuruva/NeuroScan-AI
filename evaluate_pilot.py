
import torch
import numpy as np
import matplotlib

matplotlib.use("Agg")

import matplotlib.pyplot as plt

from dataset_loader import BrainMRIDataset, IMAGE_DIR, MASK_DIR
from unet_model import UNet

# Device
device = torch.device("cpu")

# Load dataset
dataset = BrainMRIDataset(
    IMAGE_DIR,
    MASK_DIR,
    image_size=256
)

# Select an image outside the 200-image pilot subset
image, actual_mask = dataset[200]

image = image.unsqueeze(0).to(device)

# Load trained model
model = UNet().to(device)

model.load_state_dict(
    torch.load(
        "unet_pilot.pth",
        map_location=device,
        weights_only=True
    )
)

model.eval()

# Prediction
with torch.no_grad():

    prediction = model(image)

    probability = torch.sigmoid(prediction)

    predicted_mask = (
        probability >= 0.5
    ).float()

# Convert tensors to numpy
original = image.squeeze().cpu().numpy()

actual = actual_mask.squeeze().numpy()

predicted = predicted_mask.squeeze().cpu().numpy()

prob = probability.squeeze().cpu().numpy()

# Calculate Dice Score
intersection = np.sum(predicted * actual)

denominator = np.sum(predicted) + np.sum(actual)

dice = (2 * intersection + 1e-6) / (
    denominator + 1e-6
)

print("\nU-Net Prediction Results")
print("------------------------")
print("Original Image Shape:", original.shape)
print("Actual Mask Pixels:", int(actual.sum()))
print("Predicted Mask Pixels:", int(predicted.sum()))
print("Prediction Probability Min:", float(prob.min()))
print("Prediction Probability Max:", float(prob.max()))
print("Sample Dice Score:", round(float(dice), 4))

# Visualization
plt.figure(figsize=(15, 5))

plt.subplot(1, 3, 1)
plt.imshow(original, cmap="gray")
plt.title("Original MRI")
plt.axis("off")

plt.subplot(1, 3, 2)
plt.imshow(actual, cmap="gray")
plt.title("Actual Segmentation Mask")
plt.axis("off")

plt.subplot(1, 3, 3)
plt.imshow(original, cmap="gray")
plt.imshow(
    np.ma.masked_where(predicted == 0, predicted),
    cmap="autumn",
    alpha=0.6
)
plt.title("U-Net Predicted Overlay")
plt.axis("off")

plt.tight_layout()


output_path = r"C:\AI_Projects\project\pilot_prediction_v2.png"

with open(output_path, "wb") as file:
    plt.savefig(
        file,
        format="png",
        dpi=150,
        bbox_inches="tight"
    )


plt.close()

print("\nPrediction image saved successfully!")
print("File: pilot_prediction.png")
