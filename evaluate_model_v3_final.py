
import os
import time
import torch
import numpy as np
from torch.utils.data import DataLoader

from dataset_loader import BrainMRIDataset
from unet_model import UNet


# -----------------------------------
# 1. CONFIGURATION
# -----------------------------------

PROJECT_DIR = os.path.dirname(os.path.abspath(__file__))

IMAGE_DIR = os.path.join(
    PROJECT_DIR,
    "dataset",
    "segmentation_task",
    "test",
    "images"
)

MASK_DIR = os.path.join(
    PROJECT_DIR,
    "dataset",
    "segmentation_task",
    "test",
    "masks"
)

MODEL_PATH = os.path.join(
    PROJECT_DIR,
    "unet_best_v3_resumed.pth"
)
IMAGE_SIZE = 256
BATCH_SIZE = 2
THRESHOLD = 0.5

DEVICE = torch.device("cpu")


# -----------------------------------
# 2. EVALUATION FUNCTION
# -----------------------------------

def evaluate_model():

    print("\nNEUROSCAN AI - V3 MODEL EVALUATION")
    print("=" * 50)

    if not os.path.exists(MODEL_PATH):
        raise FileNotFoundError(
            f"V3 model not found: {MODEL_PATH}"
        )

    dataset = BrainMRIDataset(
        IMAGE_DIR,
        MASK_DIR,
        image_size=IMAGE_SIZE
    )

    loader = DataLoader(
        dataset,
        batch_size=BATCH_SIZE,
        shuffle=False,
        num_workers=0
    )

    print("Test Images:", len(dataset))
    print("Device:", DEVICE)

    model = UNet().to(DEVICE)

    state_dict = torch.load(
        MODEL_PATH,
        map_location=DEVICE,
        weights_only=True
    )

    model.load_state_dict(state_dict)
    model.eval()

    total_tp = 0
    total_fp = 0
    total_fn = 0
    total_tn = 0

    start_time = time.time()

    with torch.no_grad():

        for batch_index, (images, masks) in enumerate(loader):

            images = images.to(DEVICE)
            masks = masks.to(DEVICE)

            outputs = model(images)

            probabilities = torch.sigmoid(outputs)

            predictions = (
                probabilities >= THRESHOLD
            ).float()

            tp = (predictions * masks).sum().item()

            fp = (
                predictions * (1 - masks)
            ).sum().item()

            fn = (
                (1 - predictions) * masks
            ).sum().item()

            tn = (
                (1 - predictions) * (1 - masks)
            ).sum().item()

            total_tp += tp
            total_fp += fp
            total_fn += fn
            total_tn += tn

            if (batch_index + 1) % 50 == 0:
                print(
                    f"Processed: "
                    f"{min((batch_index + 1) * BATCH_SIZE, len(dataset))}"
                    f"/{len(dataset)}"
                )

    elapsed_time = time.time() - start_time

    epsilon = 1e-7

    dice = (
        2 * total_tp + epsilon
    ) / (
        2 * total_tp + total_fp + total_fn + epsilon
    )

    iou = (
        total_tp + epsilon
    ) / (
        total_tp + total_fp + total_fn + epsilon
    )

    precision = (
        total_tp + epsilon
    ) / (
        total_tp + total_fp + epsilon
    )

    recall = (
        total_tp + epsilon
    ) / (
        total_tp + total_fn + epsilon
    )

    accuracy = (
        total_tp + total_tn
    ) / (
        total_tp + total_tn + total_fp + total_fn + epsilon
    )

    print("\n" + "=" * 50)
    print("V3 TEST DATASET RESULTS")
    print("=" * 50)

    print(f"Dice Score:       {dice:.4f}")
    print(f"IoU Score:        {iou:.4f}")
    print(f"Precision:        {precision:.4f}")
    print(f"Recall:           {recall:.4f}")
    print(f"Pixel Accuracy:   {accuracy:.4f}")

    print(f"\nEvaluation Time: {elapsed_time / 60:.2f} minutes")

    print("\nEvaluation Completed Successfully!")


# -----------------------------------
# 3. MAIN
# -----------------------------------

if __name__ == "__main__":
    evaluate_model()
