from ultralytics import YOLO

model = YOLO("best_wildlife.pt")
print(model.names)