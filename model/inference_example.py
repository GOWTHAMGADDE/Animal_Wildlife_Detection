from pathlib import Path
import cv2
from ultralytics import YOLO


# Get project root folder
BASE_DIR = Path(__file__).resolve().parent.parent

# Model and image paths
MODEL_PATH = BASE_DIR / "best_wildlife.pt"
IMAGE_PATH = BASE_DIR / "final_dataset_v2" / "valid" / "images"


def run_example():

    print("Model path:", MODEL_PATH)
    print("Image path:", IMAGE_PATH)

    # Load YOLO model
    model = YOLO(str(MODEL_PATH))

    # Pick one sample image
    sample_image = next(IMAGE_PATH.glob("*.jpg"), None)

    if sample_image is None:
        raise FileNotFoundError("No sample image found")

    print("Testing image:", sample_image)

    # Run detection
    results = model.predict(
        source=str(sample_image),
        conf=0.20,
        imgsz=640,
        verbose=False
    )

    result = results[0]

    # Draw bounding boxes
    annotated = result.plot()

    # Save result
    output_path = BASE_DIR / "model" / "example_output.jpg"
    cv2.imwrite(str(output_path), annotated)

    print("Output saved:", output_path)
    print("Detections:")

    if result.boxes is None:
        print("No animals detected")
        return

    for box in result.boxes:
        x1, y1, x2, y2 = [int(v) for v in box.xyxy[0].tolist()]
        conf = float(box.conf[0])
        cls = int(box.cls[0])

        label = model.names[cls]

        print(f"{label} : {conf:.3f} @ ({x1},{y1},{x2},{y2})")


if __name__ == "__main__":
    run_example()