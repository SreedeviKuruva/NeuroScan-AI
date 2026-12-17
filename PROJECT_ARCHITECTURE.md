
# NEUROSCAN AI
## U-Net Model Architecture

### 1. Project Overview
NEUROSCAN AI is an AI-based medical image segmentation
and disease localization research project.

### 2. Deep Learning Framework
- Framework: PyTorch
- Model: U-Net
- Image Size: 256 x 256
- Input Channels: 1
- Output Channels: 1
- Execution Device: CPU

### 3. U-Net Architecture

Encoder:
- Conv Block 1: 1 to 16 channels
- Conv Block 2: 16 to 32 channels
- Conv Block 3: 32 to 64 channels
- Conv Block 4: 64 to 128 channels

Bottleneck:
- 128 to 256 channels

Decoder:
- 256 to 128 channels
- 128 to 64 channels
- 64 to 32 channels
- 32 to 16 channels

Output:
- 1 channel segmentation logits
- Sigmoid activation during prediction
- Threshold: 0.5

### 4. Dataset
- Paired MRI images and segmentation masks: 3933
- Training split: 3146
- Validation split: 787
- Independent test images: 860

### 5. Training Configuration
- Epochs: 20
- Batch Size: 2
- Optimizer: Adam
- Learning Rate: 0.0003
- Loss: BCE + Dice Loss

### 6. Evaluation Metrics
- Dice Score
- Intersection over Union (IoU)
- Precision
- Recall
- Pixel Accuracy

### 7. Explainable AI
Gradient-based input saliency maps are used
to visualize image regions influencing predictions.

### 8. Project Limitation
This is a research and educational prototype.
It is not intended for clinical diagnosis.
