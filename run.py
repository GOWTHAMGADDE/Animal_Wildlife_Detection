import os
import random
import cv2
from ultralytics import YOLO

model = YOLO("best_wildlife.pt")

dataset_path = "final_dataset_v2/valid/images"

all_images = [os.path.join(dataset_path, img) for img in os.listdir(dataset_path)]
random_images = random.sample(all_images, 10)

for i, img_path in enumerate(random_images, 1):

    results = model(img_path)
    result = results[0]

    print(f"\nImage {i}: {os.path.basename(img_path)}")

    if len(result.boxes) == 0:
        print("No detections")
    else:
        for box in result.boxes:
            cls_id = int(box.cls[0])
            conf = float(box.conf[0])
            class_name = model.names[cls_id]
            print(f"Detected: {class_name} | Confidence: {conf:.2f}")

    annotated_frame = result.plot()
    cv2.imshow("Wildlife Detection (Press X for Next, Q to Quit)", annotated_frame)

    key = cv2.waitKey(0)

    if key == ord('q'):
        break

cv2.destroyAllWindows()