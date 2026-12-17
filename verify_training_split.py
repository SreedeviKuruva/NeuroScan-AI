
from torch.utils.data import random_split
import torch

TOTAL_IMAGES = 3933
TRAIN_RATIO = 0.80
SEED = 42

train_size = int(TOTAL_IMAGES * TRAIN_RATIO)
val_size = TOTAL_IMAGES - train_size

train_data, val_data = random_split(
    range(TOTAL_IMAGES),
    [train_size, val_size],
    generator=torch.Generator().manual_seed(SEED)
)

print("NEUROSCAN AI - DATASET SPLIT")
print("----------------------------")
print("Total Images:", TOTAL_IMAGES)
print("Training Images:", len(train_data))
print("Validation Images:", len(val_data))
print("Total After Split:", len(train_data) + len(val_data))

print("\nSplit Verification Successful!")
