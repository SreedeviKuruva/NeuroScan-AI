
import os
import numpy as np
import matplotlib.pyplot as plt
from PIL import Image

BASE = r"C:\AI_Projects\project\dataset\segmentation_task\train"

IMAGE_DIR = os.path.join(BASE, "images")
MASK_DIR = os.path.join(BASE, "masks")

filename = "brisc2025_train_00001_gl_ax_t1"

image = np.array(
    Image.open(
        os.path.join(IMAGE_DIR, filename + ".jpg")
    ).convert("L")
)

mask = np.array(
    Image.open(
        os.path.join(MASK_DIR, filename + ".png")
    ).convert("L")
)

binary_mask = (mask >= 128).astype(np.uint8)

overlay = np.stack([image, image, image], axis=-1)
overlay[binary_mask == 1] = (
    overlay[binary_mask == 1] * 0.4
    + np.array([255, 0, 0]) * 0.6
).astype(np.uint8)

plt.figure(figsize=(12, 8))

plt.subplot(2, 2, 1)
plt.imshow(image, cmap="gray")
plt.title("Original MRI")
plt.axis("off")

plt.subplot(2, 2, 2)
plt.imshow(mask, cmap="gray")
plt.title("Original Mask")
plt.axis("off")

plt.subplot(2, 2, 3)
plt.imshow(binary_mask, cmap="gray")
plt.title("Binary Mask (>=128)")
plt.axis("off")

plt.subplot(2, 2, 4)
plt.imshow(overlay)
plt.title("MRI + Segmentation Overlay")
plt.axis("off")

plt.tight_layout()

output = "mask_visual_verification.png"
plt.savefig(output, dpi=150)
plt.show()

print("Saved:", output)
print("Original MRI Shape:", image.shape)
print("Original Mask Shape:", mask.shape)
print("Foreground Pixels:", int(binary_mask.sum()))
