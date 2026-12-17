
import os
import glob
import numpy as np
import matplotlib.pyplot as plt
from PIL import Image

MASK_DIR = r"C:\AI_Projects\project\dataset\segmentation_task\train\masks"

mask_files = glob.glob(
    os.path.join(MASK_DIR, "*.png")
)

ratios = []

for path in mask_files:

    mask = np.array(
        Image.open(path).convert("L")
    )

    binary = mask >= 128

    percentage = binary.sum() / binary.size * 100

    ratios.append(percentage)

plt.figure(figsize=(10, 5))

plt.hist(ratios, bins=30, edgecolor="black")

plt.xlabel("Foreground Percentage (%)")
plt.ylabel("Number of Images")
plt.title("NeuroScan AI - Mask Distribution")

plt.tight_layout()

plt.savefig(
    "mask_distribution_graph.png",
    dpi=150
)

plt.show()

print("Graph saved: mask_distribution_graph.png")
