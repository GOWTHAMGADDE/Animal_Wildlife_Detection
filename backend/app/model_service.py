from __future__ import annotations

import base64
from pathlib import Path
from typing import Any

import cv2
import numpy as np
from ultralytics import YOLO

from .config import settings


class ModelService:
    def __init__(self, model_path: str | None = None):
        chosen_path = model_path or settings.model_path
        if not Path(chosen_path).exists():
            raise FileNotFoundError(f"Model weights not found: {chosen_path}")

        self.model = YOLO(chosen_path)

    def predict(self, image_bytes: bytes) -> dict[str, Any]:
        np_buffer = np.frombuffer(image_bytes, dtype=np.uint8)
        image = cv2.imdecode(np_buffer, cv2.IMREAD_COLOR)
        if image is None:
            raise ValueError("Unable to decode image bytes")

        results = self.model.predict(
            source=image,
            conf=settings.confidence_threshold,
            iou=settings.iou_threshold,
            verbose=False,
        )

        result = results[0]
        names = result.names
        detections: list[dict[str, Any]] = []

        if result.boxes is not None:
            for box in result.boxes:
                x1, y1, x2, y2 = [int(v) for v in box.xyxy[0].tolist()]
                conf = float(box.conf[0].item())
                class_idx = int(box.cls[0].item())
                label = names.get(class_idx, str(class_idx)) if isinstance(names, dict) else names[class_idx]
                detections.append(
                    {
                        "label": str(label),
                        "confidence": conf,
                        "bbox": {
                            "x1": x1,
                            "y1": y1,
                            "x2": x2,
                            "y2": y2,
                        },
                    }
                )

        annotated = result.plot()
        _, encoded_img = cv2.imencode(".jpg", annotated)
        annotated_base64 = base64.b64encode(encoded_img.tobytes()).decode("utf-8")

        return {
            "detections": detections,
            "statistics": {
                "detected_count": len(detections),
                "unique_species": sorted({d["label"] for d in detections}),
            },
            "annotated_image_base64": annotated_base64,
        }


model_service: ModelService | None = None


def get_model_service() -> ModelService:
    global model_service
    if model_service is None:
        model_service = ModelService()
    return model_service
