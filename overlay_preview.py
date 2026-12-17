

import matplotlib
matplotlib.use("Agg")

import matplotlib.pyplot as plt
import numpy as np
from PIL import Image
import os

# ==========================================
# STEP 1: DATASET IMAGE PATHS
# ==========================================

image_path = r"C:\AI_Projects\project\dataset\segmentation_task\train\images\brisc2025_train_00001_gl_ax_t1.jpg"

mask_path = r"C:\AI_Projects\project\dataset\segmentation_task\train\masks\brisc2025_train_00001_gl_ax_t1.png"

output_path = r"C:\AI_Projects\project\overlay_preview_v2.png"


# ==========================================
# STEP 2: CHECK FILES
# ==========================================

if not os.path.exists(image_path):
    raise FileNotFoundError("MRI image not found!")

if not os.path.exists(mask_path):
    raise FileNotFoundError("Segmentation mask not found!")


# ==========================================
# STEP 3: LOAD MRI IMAGE AND MASK
# ==========================================

print("Loading MRI image...")

image = np.array(
    Image.open(image_path).convert("RGB")
)

mask = np.array(
    Image.open(mask_path).convert("L")
)

print("MRI Image loaded successfully!")
print("Mask loaded successfully!")


# ==========================================
# STEP 4: CHECK IMAGE DIMENSIONS
# ==========================================

print("\nMRI Image Shape:", image.shape)
print("Mask Shape:", mask.shape)

if image.shape[:2] != mask.shape:
    raise ValueError("Image and mask dimensions do not match!")


# ==========================================
# STEP 5: CONVERT MASK INTO BINARY MASK
# ==========================================

binary_mask = mask >= 128

foreground_pixels = np.sum(binary_mask)
background_pixels = np.sum(~binary_mask)

print("\nForeground Pixels:", foreground_pixels)
print("Background Pixels:", background_pixels)

print("Unique Mask Values:", np.unique(mask))


# ==========================================
# STEP 6: CREATE RED OVERLAY
# ==========================================

overlay = np.zeros(
    (binary_mask.shape[0], binary_mask.shape[1], 4),
    dtype=np.float32
)

# Red color only inside the target region
overlay[binary_mask] = [1.0, 0.0, 0.0, 0.45]


# ==========================================
# STEP 7: DISPLAY THREE IMAGES
# ==========================================

plt.figure(figsize=(18, 6))

# Original MRI
plt.subplot(1, 3, 1)

plt.imshow(image)

plt.title(
    "Original MRI Image",
    fontsize=14
)

plt.axis("off")


# Binary Segmentation Mask
plt.subplot(1, 3, 2)

plt.imshow(
    binary_mask,
    cmap="gray"
)

plt.title(
    "Binary Segmentation Mask",
    fontsize=14
)

plt.axis("off")


# MRI with Red Overlay
plt.subplot(1, 3, 3)

plt.imshow(image)

plt.imshow(overlay)

plt.title(
    "MRI with Segmentation Overlay",
    fontsize=14
)

plt.axis("off")


# ==========================================
# STEP 8: SAVE FINAL OUTPUT
# ==========================================

plt.tight_layout()

plt.savefig(
    output_path,
    dpi=150,
    bbox_inches="tight"
)

plt.close()

print("\n================================")
print("OVERLAY GENERATED SUCCESSFULLY!")
print("================================")

print("Output saved at:")
print(output_path)

print("\nTotal Foreground Pixels:", foreground_pixels)

print("All operations completed!")
