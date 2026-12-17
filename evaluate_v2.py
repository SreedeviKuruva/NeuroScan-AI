
import torch
import numpy as np
from torch.utils.data import DataLoader, Subset

from dataset_loader import BrainMRIDataset, IMAGE_DIR, MASK_DIR
from unet_model import UNet

DEVICE = torch.device("cpu")
THRESHOLD = 0.5

dataset = BrainMRIDataset(
    IMAGE_DIR,
    MASK_DIR,
    image_size=256
)

# Validation indices: 320 to 399
validation_dataset = Subset(
    dataset,
    range(320, 400)
)

loader = DataLoader(
    validation_dataset,
    batch_size=2,
    shuffle=False,
    num_workers=0
)

model = UNet().to(DEVICE)

model.load_state_dict(
    torch.load(
        "unet_best_v2.pth",
        map_location=DEVICE,
        weights_only=True
    )
)

model.eval()

dice_scores = []
iou_scores = []

with torch.no_grad():
    for images, masks in loader:

        outputs = model(images.to(DEVICE))
        predictions = (
            torch.sigmoid(outputs) >= THRESHOLD
        ).float()

        for i in range(images.size(0)):

            pred = predictions[i]
            target = masks[i]

            intersection = (pred * target).sum().item()
            pred_sum = pred.sum().item()
            target_sum = target.sum().item()

            union = pred_sum + target_sum - intersection

            dice = (2 * intersection + 1e-6) / (
                pred_sum + target_sum + 1e-6
            )

            iou = (intersection + 1e-6) / (
                union + 1e-6
            )

            dice_scores.append(dice)
            iou_scores.append(iou)

mean_dice = np.mean(dice_scores)
mean_iou = np.mean(iou_scores)

print("\n================================")
print("U-NET V2 EVALUATION RESULTS")
print("================================")
print("Validation Images:", len(validation_dataset))
print("Mean Dice Score:", round(mean_dice, 4))
print("Mean Dice Percentage:", round(mean_dice * 100, 2), "%")
print("Mean IoU Score:", round(mean_iou, 4))
print("Mean IoU Percentage:", round(mean_iou * 100, 2), "%")
print("\nEvaluation Completed Successfully!")
