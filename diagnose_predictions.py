
import torch
import numpy as np
from torch.utils.data import Subset, DataLoader

from dataset_loader import BrainMRIDataset, IMAGE_DIR, MASK_DIR
from unet_model import UNet

device = torch.device("cpu")

dataset = BrainMRIDataset(
    IMAGE_DIR,
    MASK_DIR,
    image_size=256
)

# Check 10 images not used in pilot training
check_dataset = Subset(dataset, range(200, 210))

loader = DataLoader(
    check_dataset,
    batch_size=1,
    shuffle=False,
    num_workers=0
)

model = UNet().to(device)

model.load_state_dict(
    torch.load(
        "unet_pilot.pth",
        map_location=device,
        weights_only=True
    )
)

model.eval()

thresholds = [0.3, 0.5, 0.7]
scores = {t: [] for t in thresholds}

print("\nPREDICTION DIAGNOSTIC RESULTS")
print("--------------------------------")

with torch.no_grad():
    for index, (images, masks) in enumerate(loader, start=200):

        outputs = model(images.to(device))
        probabilities = torch.sigmoid(outputs)

        target = masks[0]
        print(f"\nImage Index: {index}")
        print("Actual Mask Pixels:", int(target.sum().item()))
        print(
            "Probability Range:",
            round(probabilities.min().item(), 4),
            "to",
            round(probabilities.max().item(), 4)
        )

        for threshold in thresholds:

            pred = (probabilities[0] >= threshold).float()

            intersection = (pred * target).sum().item()
            pred_sum = pred.sum().item()
            target_sum = target.sum().item()

            dice = (2 * intersection + 1e-6) / (
                pred_sum + target_sum + 1e-6
            )

            scores[threshold].append(dice)

            print(
                f"Threshold {threshold}: "
                f"Predicted Pixels={int(pred_sum)}, "
                f"Dice={dice:.4f}"
            )

print("\n--------------------------------")
print("AVERAGE DICE BY THRESHOLD")

for threshold in thresholds:
    print(
        f"Threshold {threshold}: "
        f"{np.mean(scores[threshold]):.4f}"
    )

print("\nDiagnosis Completed!")
