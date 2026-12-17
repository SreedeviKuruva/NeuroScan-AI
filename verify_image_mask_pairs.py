
import os
import glob

BASE = r"C:\AI_Projects\project\dataset\segmentation_task"

for split in ["train", "test"]:

    image_dir = os.path.join(BASE, split, "images")
    mask_dir = os.path.join(BASE, split, "masks")

    images = sorted(glob.glob(os.path.join(image_dir, "*.jpg")))

    matched = 0
    missing = []

    for image_path in images:

        filename = os.path.splitext(
            os.path.basename(image_path)
        )[0] + ".png"

        mask_path = os.path.join(mask_dir, filename)

        if os.path.exists(mask_path):
            matched += 1
        else:
            missing.append(filename)

    print("\n", split.upper(), "DATASET")
    print("Total Images:", len(images))
    print("Matched Masks:", matched)
    print("Missing Masks:", len(missing))

    if missing:
        print("Missing examples:", missing[:5])

print("\nPAIR VERIFICATION COMPLETED")
