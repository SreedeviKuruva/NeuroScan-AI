
import os
import glob
import numpy as np
from PIL import Image

mask_folder = r"C:\AI_Projects\project\dataset\segmentation_task\train\masks"

mask_files = sorted(glob.glob(os.path.join(mask_folder, "*.png")))

print("Total Training Masks:", len(mask_files))
print("\nChecking first 10 masks...\n")

for mask_path in mask_files[:10]:
    mask = np.array(Image.open(mask_path).convert("L"))

    values, counts = np.unique(mask, return_counts=True)

    print("File:", os.path.basename(mask_path))
    print("Shape:", mask.shape)
    print("Unique Values:", values)
    print("Pixel Counts:", counts)
    print("-" * 60)

print("\nMask inspection completed!")
