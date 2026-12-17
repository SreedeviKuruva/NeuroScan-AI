
import torch
import cv2
import numpy as np


def generate_saliency_map(model, input_tensor, device):
    """
    Generate a gradient-based saliency map
    for a U-Net MRI segmentation model.
    """

    model.eval()

    image = input_tensor.clone().detach().to(device)
    image.requires_grad_(True)

    model.zero_grad(set_to_none=True)

    # Forward pass
    output = model(image)
    probability = torch.sigmoid(output)

    # Select predicted region for explanation
    predicted_mask = (probability.detach() >= 0.5)

    if predicted_mask.any():
        score = probability[predicted_mask].mean()
    else:
        score = probability.max()

    # Calculate gradients
    score.backward()

    gradients = image.grad.detach().abs()

    # Convert gradients to NumPy
    saliency = gradients[0, 0].cpu().numpy()

    # Normalize between 0 and 1
    saliency = saliency - saliency.min()

    if saliency.max() > 0:
        saliency = saliency / saliency.max()

    # Smooth the heatmap
    saliency = cv2.GaussianBlur(
        saliency.astype(np.float32),
        (7, 7),
        0
    )

    saliency = np.clip(saliency, 0, 1)

    return saliency


def create_heatmap_overlay(original_image, saliency_map):
    """
    Create a visual heatmap overlay on the MRI image.
    """

    original = cv2.resize(
        original_image,
        (256, 256)
    )

    heatmap = (saliency_map * 255).astype(np.uint8)

    colored_heatmap = cv2.applyColorMap(
        heatmap,
        cv2.COLORMAP_JET
    )

    original_bgr = cv2.cvtColor(
        original,
        cv2.COLOR_GRAY2BGR
    )

    overlay = cv2.addWeighted(
        original_bgr,
        0.55,
        colored_heatmap,
        0.45,
        0
    )

    overlay = cv2.resize(
        overlay,
        (512, 512)
    )

    return overlay
