
import os
import uuid

import torch
import numpy as np

from PIL import Image
from flask import Flask, render_template, request, jsonify, url_for
from flask_cors import CORS

from unet_model import UNet
from explainability import (
    generate_saliency_map,
    create_heatmap_overlay
)


# --------------------------------------------------
# 1. APPLICATION CONFIGURATION
# --------------------------------------------------

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

app = Flask(__name__)

CORS(app)

UPLOAD_FOLDER = os.path.join(
    BASE_DIR,
    "static",
    "uploads"
)

os.makedirs(UPLOAD_FOLDER, exist_ok=True)

app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER
app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024

DEVICE = torch.device("cpu")

IMAGE_SIZE = 256
PREDICTION_THRESHOLD = 0.5

MODEL_PATH = os.path.join(
    BASE_DIR,
    "unet_best_v3_resumed.pth"
)


# --------------------------------------------------
# 2. LOAD TRAINED U-NET V3 MODEL
# --------------------------------------------------

print("Loading NeuroScan AI V3 model...")

model = UNet().to(DEVICE)

model.load_state_dict(
    torch.load(
        MODEL_PATH,
        map_location=DEVICE,
        weights_only=True
    )
)

model.eval()

print("NeuroScan AI V3 model loaded successfully.")


# --------------------------------------------------
# 3. IMAGE PREPROCESSING
# --------------------------------------------------

def preprocess_image(image):

    image = image.convert("L")

    image = image.resize(
        (IMAGE_SIZE, IMAGE_SIZE),
        Image.Resampling.BILINEAR
    )

    image_array = np.array(
        image,
        dtype=np.float32
    ) / 255.0

    tensor = torch.from_numpy(
        image_array
    ).unsqueeze(0).unsqueeze(0)

    return tensor.to(DEVICE), image


# --------------------------------------------------
# 4. SAVE IMAGE
# --------------------------------------------------

def save_image(image, filename):

    image_path = os.path.join(
        UPLOAD_FOLDER,
        filename
    )

    image.save(image_path)

    return url_for(
        "static",
        filename=f"uploads/{filename}"
    )


# --------------------------------------------------
# 5. SEGMENTATION PREDICTION
# --------------------------------------------------

def predict_segmentation(tensor):

    with torch.no_grad():

        output = model(tensor)

        probability = torch.sigmoid(
            output
        )[0, 0].cpu().numpy()

    predicted_mask = (
        probability >= PREDICTION_THRESHOLD
    ).astype(np.uint8)

    return probability, predicted_mask


# --------------------------------------------------
# 6. CREATE SEGMENTATION OVERLAY
# --------------------------------------------------

def create_segmentation_overlay(image, predicted_mask):

    image_array = np.array(image.convert("RGB"))

    overlay = image_array.copy()

    red_region = np.zeros_like(overlay)
    red_region[:, :, 0] = 255

    selected_pixels = predicted_mask == 1

    overlay[selected_pixels] = (
        0.5 * overlay[selected_pixels]
        + 0.5 * red_region[selected_pixels]
    ).astype(np.uint8)

    return Image.fromarray(overlay)


# --------------------------------------------------
# 7. HEALTH CHECK API
# --------------------------------------------------

@app.route("/api/health", methods=["GET"])
def health():

    return jsonify({
        "status": "success",
        "message": "NeuroScan AI backend is running.",
        "model": "U-Net V3",
        "device": "CPU"
    })


# --------------------------------------------------
# 8. MRI ANALYSIS API
# --------------------------------------------------

@app.route("/api/analyze", methods=["POST"])
def analyze_mri():

    if "image" not in request.files:

        return jsonify({
            "status": "error",
            "message": "No MRI image was provided."
        }), 400

    file = request.files["image"]

    if file.filename == "":

        return jsonify({
            "status": "error",
            "message": "Please select an MRI image."
        }), 400

    allowed_extensions = {
        ".png",
        ".jpg",
        ".jpeg"
    }

    extension = os.path.splitext(
        file.filename
    )[1].lower()

    if extension not in allowed_extensions:

        return jsonify({
            "status": "error",
            "message": "Only PNG and JPG images are supported."
        }), 400

    try:

        # Read uploaded image
        image = Image.open(file).convert("L")

        # Preprocess image
        tensor, resized_image = preprocess_image(image)

        # Generate segmentation prediction
        probability, predicted_mask = predict_segmentation(tensor)

        # Create segmentation overlay
        overlay = create_segmentation_overlay(
            resized_image,
            predicted_mask
        )

        # Create binary mask image
        mask_image = Image.fromarray(
            predicted_mask * 255
        )

        # Generate saliency visualization
        saliency_map = generate_saliency_map(
            model,
            tensor,
            DEVICE
        )

        heatmap = create_heatmap_overlay(
            np.array(resized_image),
            saliency_map
        )

        heatmap_image = Image.fromarray(
            heatmap.astype(np.uint8)
        )

        # Generate unique ID
        file_id = uuid.uuid4().hex

        # Save output images
        original_url = save_image(
            resized_image,
            f"{file_id}_original.png"
        )

        mask_url = save_image(
            mask_image,
            f"{file_id}_mask.png"
        )

        overlay_url = save_image(
            overlay,
            f"{file_id}_overlay.png"
        )

        heatmap_url = save_image(
            heatmap_image,
            f"{file_id}_heatmap.png"
        )

        # Calculate predicted foreground pixel percentage
        foreground_percentage = float(
            np.mean(predicted_mask) * 100
        )

        return jsonify({

            "status": "success",

            "message": "MRI segmentation completed.",

            "model": "NeuroScan AI U-Net V3",

            "image_size": IMAGE_SIZE,

            "threshold": PREDICTION_THRESHOLD,

            "results": {

                "original_image": original_url,

                "segmentation_mask": mask_url,

                "segmentation_overlay": overlay_url,

                "saliency_heatmap": heatmap_url,

                "foreground_pixel_percentage": round(
                    foreground_percentage,
                    2
                )
            },

            "disclaimer": (
                "Research prototype only. "
                "This segmentation output is not a medical diagnosis."
            )

        })

    except Exception:

        app.logger.exception(
            "MRI analysis failed"
        )

        return jsonify({
            "status": "error",
            "message": "MRI processing failed. Please check the image and backend logs."
        }), 500


# --------------------------------------------------
# 9. ORIGINAL FLASK WEB PAGE
# --------------------------------------------------

@app.route("/", methods=["GET", "POST"])
def index():

    original_image = None
    result_image = None
    heatmap_image = None
    message = None

    if request.method == "POST":

        file = request.files.get("image")

        if file is None or file.filename == "":

            message = "Please select an MRI image."

        else:

            try:

                image = Image.open(file).convert("L")

                tensor, resized_image = preprocess_image(image)

                probability, predicted_mask = predict_segmentation(
                    tensor
                )

                overlay = create_segmentation_overlay(
                    resized_image,
                    predicted_mask
                )

                saliency_map = generate_saliency_map(
                    model,
                    tensor,
                    DEVICE
                )

                heatmap = create_heatmap_overlay(
                    np.array(resized_image),
                    saliency_map
                )

                file_id = uuid.uuid4().hex

                original_image = save_image(
                    resized_image,
                    f"{file_id}_original.png"
                )

                result_image = save_image(
                    overlay,
                    f"{file_id}_result.png"
                )

                heatmap_image = save_image(
                    Image.fromarray(
                        heatmap.astype(np.uint8)
                    ),
                    f"{file_id}_heatmap.png"
                )

                message = (
                    "MRI segmentation completed. "
                    "Research prototype only."
                )

            except Exception:

                app.logger.exception(
                    "Web page MRI processing failed"
                )

                message = "MRI processing failed."

    return render_template(
        "index.html",
        original_image=original_image,
        result_image=result_image,
        heatmap_image=heatmap_image,
        message=message
    )


# --------------------------------------------------
# 10. FILE SIZE ERROR HANDLER
# --------------------------------------------------

@app.errorhandler(413)
def file_too_large(error):

    return jsonify({
        "status": "error",
        "message": "File size must be less than 10 MB."
    }), 413


# --------------------------------------------------
# 11. START APPLICATION
# --------------------------------------------------

if __name__ == "__main__":

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
