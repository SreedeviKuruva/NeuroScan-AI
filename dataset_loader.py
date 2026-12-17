

import os
import glob
import numpy as np
import torch
from torch.utils.data import Dataset, DataLoader
from PIL import Image

IMAGE_DIR = r"C:\AI_Projects\project\dataset\segmentation_task\train\images"
MASK_DIR = r"C:\AI_Projects\project\dataset\segmentation_task\train\masks"

class BrainMRIDataset(Dataset):

    def __init__(self, image_dir, mask_dir, image_size=256):

        self.image_dir = image_dir
        self.mask_dir = mask_dir
        self.image_size = image_size

        self.image_files = sorted(
            glob.glob(os.path.join(image_dir, "*.jpg"))
        )

        self.mask_files = []

        for image_path in self.image_files:
            filename = os.path.splitext(
                os.path.basename(image_path)
            )[0] + ".png"

            mask_path = os.path.join(mask_dir, filename)

            if not os.path.exists(mask_path):
                raise FileNotFoundError(
                    f"Matching mask not found: {filename}"
                )

            self.mask_files.append(mask_path)

        print("Total paired images:", len(self.image_files))

    def __len__(self):
        return len(self.image_files)

    def __getitem__(self, index):

        image = Image.open(
            self.image_files[index]
        ).convert("L")

        mask = Image.open(
            self.mask_files[index]
        ).convert("L")

        image = image.resize(
            (self.image_size, self.image_size),
            Image.Resampling.BILINEAR
        )

        mask = mask.resize(
            (self.image_size, self.image_size),
            Image.Resampling.NEAREST
        )

        image = np.array(image, dtype=np.float32) / 255.0

        mask = np.array(mask, dtype=np.uint8)
        mask = (mask >= 128).astype(np.float32)

        image = torch.from_numpy(image).unsqueeze(0)
        mask = torch.from_numpy(mask).unsqueeze(0)

        return image, mask


if __name__ == "__main__":

    dataset = BrainMRIDataset(
        IMAGE_DIR,
        MASK_DIR,
        image_size=256
    )

    loader = DataLoader(
        dataset,
        batch_size=2,
        shuffle=True,
        num_workers=0
    )

    images, masks = next(iter(loader))

    print("\nDataset Loader Test Successful!")
    print("Image Batch Shape:", images.shape)
    print("Mask Batch Shape:", masks.shape)
    print("Image Minimum:", images.min().item())
    print("Image Maximum:", images.max().item())
    print("Mask Unique Values:", torch.unique(masks))
    print("Total Batches:", len(loader))
