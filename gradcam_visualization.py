
import torch
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

from dataset_loader import BrainMRIDataset, IMAGE_DIR, MASK_DIR
from unet_model import UNet

DEVICE = torch.device("cpu")
IMAGE_INDEX = 350

dataset = BrainMRIDataset(
    IMAGE_DIR,
    MASK_DIR,
    image_size=256
)

image, actual_mask = dataset[IMAGE_INDEX]
input_tensor = image.unsqueeze(0).to(DEVICE)

model = UNet().to(DEVICE)

model.load_state_dict(
    torch.load(
        "unet_best_v2.pth",
        map_location=DEVICE,
        weights_only=True
    )
)

model.eval()

# Capture bottleneck activations and gradients
activations = None
gradients = None

def forward_hook(module, inputs, output):
    global activations
    activations = output

def backward_hook(module, grad_input, grad_output):
    global gradients
    gradients = grad_output[0]

# In this U-Net, bottleneck is the deepest encoder block
target_layer = model.bottleneck

forward_handle = target_layer.register_forward_hook(
    forward_hook
)

backward_handle = target_layer.register_full_backward_hook(
    backward_hook
)

model.zero_grad()

output = model(input_tensor)

# Use sum of predicted segmentation logits as target
score = output.sum()
score.backward()

weights = gradients.mean(dim=(2, 3), keepdim=True)

cam = (weights * activations).sum(dim=1, keepdim=True)
cam = torch.relu(cam)

cam = torch.nn.functional.interpolate(
    cam,
    size=(256, 256),
    mode="bilinear",
    align_corners=False
)

cam = cam[0, 0].detach().numpy()

if cam.max() > cam.min():
    cam = (cam - cam.min()) / (cam.max() - cam.min())
else:
    cam = np.zeros_like(cam)

original = image[0].numpy()
actual = actual_mask[0].numpy()

probability = torch.sigmoid(output)[0, 0].detach().numpy()
predicted = (probability >= 0.5).astype(np.uint8)

# Remove hooks
forward_handle.remove()
backward_handle.remove()

# Visualization
plt.figure(figsize=(15, 5))

plt.subplot(1, 4, 1)
plt.imshow(original, cmap="gray")
plt.title("Original MRI")
plt.axis("off")

plt.subplot(1, 4, 2)
plt.imshow(predicted, cmap="gray")
plt.title("U-Net Prediction")
plt.axis("off")

plt.subplot(1, 4, 3)
plt.imshow(cam, cmap="jet")
plt.title("Grad-CAM Heatmap")
plt.axis("off")

plt.subplot(1, 4, 4)
plt.imshow(original, cmap="gray")
plt.imshow(cam, cmap="jet", alpha=0.4)
plt.title("Explainable AI Overlay")
plt.axis("off")

plt.tight_layout()
plt.savefig("gradcam_explanation.png", dpi=150)
plt.close()

print("Grad-CAM Visualization Completed!")
print("Saved: gradcam_explanation.png")
print("Actual Mask Pixels:", int(actual.sum()))
print("Predicted Mask Pixels:", int(predicted.sum()))
print("CAM Minimum:", float(cam.min()))
print("CAM Maximum:", float(cam.max()))
