
import torch

# NeuroScan AI - Improved Training Configuration

DEVICE = torch.device("cpu")

IMAGE_SIZE = 256

BATCH_SIZE = 2

EPOCHS = 20

LEARNING_RATE = 0.0003

TRAIN_RATIO = 0.80

VALIDATION_RATIO = 0.20

SEED = 42

# Reproducibility
torch.manual_seed(SEED)

print("NEUROSCAN AI TRAINING CONFIGURATION")
print("-----------------------------------")
print("Device:", DEVICE)
print("Image Size:", IMAGE_SIZE)
print("Batch Size:", BATCH_SIZE)
print("Epochs:", EPOCHS)
print("Learning Rate:", LEARNING_RATE)
print("Training Ratio:", TRAIN_RATIO)
print("Validation Ratio:", VALIDATION_RATIO)
print("Seed:", SEED)

print("\nConfiguration Loaded Successfully!")
