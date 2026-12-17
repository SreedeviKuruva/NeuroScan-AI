
import torch
import numpy as np
from torch.utils.data import Subset, DataLoader
import torch.nn.functional as F

from dataset_loader import BrainMRIDataset, IMAGE_DIR, MASK_DIR
from unet_model import UNet

DEVICE = torch.device("cpu")
THRESHOLD = 0.5

dataset = BrainMRIDataset(
    IMAGE_DIR,
    MASK_DIR,
    image_size=256
)

# Use 10 images from the held-out portion
loader = DataLoader(
    Subset(dataset, range(400, 410)),
    batch_size=1,
    shuffle=False
)

model = UNet().to(DEVICE)

model.load_state_dict(
    torch.load(
        "unet_best_v2.pth",
        map_location=DEVICE,
        weights_only=True
    )
)

model.eval()

activation = None
gradient = None

def forward_hook(module, inputs, output):
    global activation
    activation = output

def backward_hook(module, grad_input, grad_output):
    global gradient
    gradient = grad_output[0]

target_layer = model.bottleneck

handle1 = target_layer.register_forward_hook(forward_hook)
handle2 = target_layer.register_full_backward_hook(backward_hook)

overlap_scores = []

for index, (images, masks) in enumerate(loader, start=400):

    model.zero_grad()

    images = images.to(DEVICE)
    output = model(images)

    score = output.sum()
    score.backward()

    weights = gradient.mean(
        dim=(2, 3),
        keepdim=True
    )

    cam = torch.relu(
        (weights * activation).sum(dim=1, keepdim=True)
    )

    cam = F.interpolate(
        cam,
        size=(256, 256),
        mode="bilinear",
        align_corners=False
    )

    cam = cam[0, 0].detach().numpy()

    if cam.max() > cam.min():
        cam = (
            cam - cam.min()
        ) / (
            cam.max() - cam.min()
        )
    else:
        cam = np.zeros_like(cam)

    # Compare top 20% heatmap pixels with actual mask
    explanation = (cam >= 0.8).astype(np.float32)
    target = masks[0, 0].numpy()

    intersection = np.sum(explanation * target)
    union = np.sum(
        (explanation + target) > 0
    )

    iou = (
        intersection + 1e-6
    ) / (
        union + 1e-6
    )

    overlap_scores.append(iou)

    print(
        f"Image {index} - "
        f"Explanation IoU: {iou:.4f}"
    )

handle1.remove()
handle2.remove()

print("\n================================")
print("EXPLAINABILITY EVALUATION")
print("================================")
print("Images Evaluated:", len(overlap_scores))
print(
    "Mean Explanation IoU:",
    round(float(np.mean(overlap_scores)), 4)
)
print(
    "Mean Explanation IoU Percentage:",
    round(float(np.mean(overlap_scores)) * 100, 2),
    "%"
)
print("\nEvaluation Completed!")
