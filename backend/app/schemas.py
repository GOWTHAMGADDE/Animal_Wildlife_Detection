from pydantic import BaseModel


class BoundingBox(BaseModel):
    x1: int
    y1: int
    x2: int
    y2: int


class DetectionItem(BaseModel):
    label: str
    confidence: float
    bbox: BoundingBox


class DetectionStatistics(BaseModel):
    detected_count: int
    unique_species: list[str]


class PredictResponse(BaseModel):
    detections: list[DetectionItem]
    statistics: DetectionStatistics
    annotated_image_base64: str
