
import torch
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

from dataset_loader import BrainMRIDataset, IMAGE_DIR, MASK_DIR
from unet_model import UNet

DEVICE = torch.device("cpu")
IMAGE_INDEX = 350
THRESHOLD = 0.5

dataset = BrainMRIDataset(
    IMAGE_DIR,
    MASK_DIR,
    image_size=256
)

image, actual_mask = dataset[IMAGE_INDEX]

model = UNet().to(DEVICE)

model.load_state_dict(
    torch.load(
        "unet_best_v2.pth",
        map_location=DEVICE,
        weights_only=True
    )
)

model.eval()

with torch.no_grad():
    output = model(image.unsqueeze(0).to(DEVICE))
    probability = torch.sigmoid(output)[0, 0].numpy()

predicted_mask = (probability >= THRESHOLD).astype(np.uint8)

original = image[0].numpy()
actual = actual_mask[0].numpy()

overlay = np.stack([original] * 3, axis=-1)
overlay[predicted_mask == 1] = (
    overlay[predicted_mask == 1] * 0.5
    + np.array([1.0, 0.0, 0.0]) * 0.5
)

plt.figure(figsize=(12, 5))

plt.subplot(1, 4, 1)
plt.imshow(original, cmap="gray")
plt.title("Original MRI")
plt.axis("off")

plt.subplot(1, 4, 2)
plt.imshow(actual, cmap="gray")
plt.title("Actual Mask")
plt.axis("off")

plt.subplot(1, 4, 3)
plt.imshow(predicted_mask, cmap="gray")
plt.title("Predicted Mask")
plt.axis("off")

plt.subplot(1, 4, 4)
plt.imshow(overlay)
plt.title("Prediction Overlay")
plt.axis("off")

plt.tight_layout()
plt.savefig("v2_prediction_preview.png", dpi=150)
plt.close()

print("V2 Prediction Visualization Completed!")
print("Image saved: v2_prediction_preview.png")
print("Actual Mask Pixels:", int(actual.sum()))
print("Predicted Mask Pixels:", int(predicted_mask.sum()))
print("Probability Min:", float(probability.min()))
print("Probability Max:", float(probability.max()))
