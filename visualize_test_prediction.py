
import torch
import matplotlib.pyplot as plt

from unet_model import UNet
from dataset_loader import BrainMRIDataset

print("Loading NeuroScan AI model...")

device = torch.device("cpu")

model = UNet().to(device)

checkpoint = torch.load(
    "unet_best_v2.pth",
    map_location=device,
    weights_only=True
)

model.load_state_dict(checkpoint)
model.eval()

print("Model loaded successfully!")

dataset = BrainMRIDataset(
    "dataset/segmentation_task/test/images",
    "dataset/segmentation_task/test/masks"
)

# First test image
image, actual_mask = dataset[0]

input_image = image.unsqueeze(0).to(device)

with torch.no_grad():
    logits = model(input_image)
    probability = torch.sigmoid(logits)
    prediction = (probability >= 0.5).float()

# Convert tensors to NumPy
original = image.squeeze().numpy()
actual = actual_mask.squeeze().numpy()
predicted = prediction.squeeze().cpu().numpy()
heatmap = probability.squeeze().cpu().numpy()

# Create visualization
fig, axes = plt.subplots(1, 4, figsize=(16, 5))

axes[0].imshow(original, cmap="gray")
axes[0].set_title("Original MRI")

axes[1].imshow(actual, cmap="gray")
axes[1].set_title("Ground Truth Mask")

axes[2].imshow(predicted, cmap="gray")
axes[2].set_title("AI Predicted Mask")

axes[3].imshow(heatmap, cmap="jet", vmin=0, vmax=1)
axes[3].set_title("AI Probability Heatmap")

for ax in axes:
    ax.axis("off")

plt.suptitle("NeuroScan AI - Test Sample 0")
plt.tight_layout()

plt.savefig(
    "v2_test_sample_0.png",
    dpi=150,
    bbox_inches="tight"
)

print("Visualization saved: v2_test_sample_0.png")

plt.show()
