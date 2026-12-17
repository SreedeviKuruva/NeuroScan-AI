
import torch
import numpy as np
from torch.utils.data import DataLoader, Subset

from dataset_loader import BrainMRIDataset, IMAGE_DIR, MASK_DIR
from unet_model import UNet

# Configuration
device = torch.device("cpu")
BATCH_SIZE = 2
THRESHOLD = 0.5

# Load dataset
dataset = BrainMRIDataset(
    IMAGE_DIR,
    MASK_DIR,
    image_size=256
)

# Use 40 images not included in pilot training
validation_dataset = Subset(dataset, range(200, 240))

validation_loader = DataLoader(
    validation_dataset,
    batch_size=BATCH_SIZE,
    shuffle=False,
    num_workers=0
)

# Load trained model
model = UNet().to(device)

model.load_state_dict(
    torch.load(
        "unet_pilot.pth",
        map_location=device,
        weights_only=True
    )
)

model.eval()

dice_scores = []
iou_scores = []

with torch.no_grad():

    for images, masks in validation_loader:

        images = images.to(device)
        masks = masks.to(device)

        outputs = model(images)

        probabilities = torch.sigmoid(outputs)

        predictions = (
            probabilities >= THRESHOLD
        ).float()

        # Calculate metrics for each image
        for i in range(images.size(0)):

            pred = predictions[i]
            target = masks[i]

            intersection = (pred * target).sum().item()

            pred_sum = pred.sum().item()
            target_sum = target.sum().item()

            union = pred_sum + target_sum - intersection

            dice = (
                2 * intersection + 1e-6
            ) / (
                pred_sum + target_sum + 1e-6
            )

            iou = (
                intersection + 1e-6
            ) / (
                union + 1e-6
            )

            dice_scores.append(dice)
            iou_scores.append(iou)

# Final results
mean_dice = np.mean(dice_scores)
mean_iou = np.mean(iou_scores)

print("\n================================")
print("U-NET VALIDATION RESULTS")
print("================================")

print("Validation Images:", len(validation_dataset))
print("Mean Dice Score:", round(mean_dice, 4))
print("Mean Dice Percentage:", round(mean_dice * 100, 2), "%")
print("Mean IoU Score:", round(mean_iou, 4))
print("Mean IoU Percentage:", round(mean_iou * 100, 2), "%")

print("\nEvaluation Completed Successfully!")
