

import matplotlib
matplotlib.use("Agg")

import matplotlib.pyplot as plt
from PIL import Image
import os

image_path = r"C:\AI_Projects\project\dataset\segmentation_task\train\images\brisc2025_train_00001_gl_ax_t1.jpg"

mask_path = r"C:\AI_Projects\project\dataset\segmentation_task\train\masks\brisc2025_train_00001_gl_ax_t1.png"

print("Loading MRI image...")

image = Image.open(image_path).convert("RGB")
mask = Image.open(mask_path)

print("Image size:", image.size)
print("Mask size:", mask.size)

plt.figure(figsize=(10, 5))

plt.subplot(1, 2, 1)
plt.imshow(image)
plt.title("Original MRI Image")
plt.axis("off")

plt.subplot(1, 2, 2)
plt.imshow(mask, cmap="gray")
plt.title("Segmentation Mask")
plt.axis("off")

plt.tight_layout()

output_path = r"C:\AI_Projects\project\mri_mask_preview.png"

plt.savefig(output_path, dpi=150)

print("SUCCESS! Image saved at:", output_path)
