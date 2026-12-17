
import os
import glob
import numpy as np
from PIL import Image

MASK_DIR = r"C:\AI_Projects\project\dataset\segmentation_task\train\masks"

mask_files = sorted(
    glob.glob(os.path.join(MASK_DIR, "*.png"))
)

foreground_ratios = []

for path in mask_files:

    mask = np.array(
        Image.open(path).convert("L")
    )

    binary_mask = mask >= 128

    ratio = binary_mask.sum() / binary_mask.size

    foreground_ratios.append(ratio)

foreground_ratios = np.array(foreground_ratios)

print("\nNEUROSCAN AI - MASK DISTRIBUTION")
print("--------------------------------")

print("Total Masks:", len(mask_files))
print("Average Foreground %:",
      round(foreground_ratios.mean() * 100, 2))

print("Minimum Foreground %:",
      round(foreground_ratios.min() * 100, 2))

print("Maximum Foreground %:",
      round(foreground_ratios.max() * 100, 2))

print("Masks with no foreground:",
      int(np.sum(foreground_ratios == 0)))

print("Masks with foreground below 1%:",
      int(np.sum(foreground_ratios < 0.01)))

print("Masks with foreground above 50%:",
      int(np.sum(foreground_ratios > 0.50)))

print("\nANALYSIS COMPLETED")
