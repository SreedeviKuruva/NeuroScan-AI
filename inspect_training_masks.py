
import os
import glob
import numpy as np
from PIL import Image

MASK_DIR = r"C:\AI_Projects\project\dataset\segmentation_task\train\masks"

mask_files = sorted(
    glob.glob(os.path.join(MASK_DIR, "*.png"))
)

print("NEUROSCAN AI - MASK VERIFICATION")
print("Total masks:", len(mask_files))

for mask_path in mask_files[:10]:

    mask = np.array(
        Image.open(mask_path).convert("L")
    )

    values, counts = np.unique(
        mask, return_counts=True
    )

    print("\nMask:", os.path.basename(mask_path))
    print("Unique Values:", values.tolist())
    print("Pixels >= 128:", int(np.sum(mask >= 128)))
    print("Pixels > 0:", int(np.sum(mask > 0)))

print("\nMASK VERIFICATION COMPLETED")
