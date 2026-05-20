# WildSight AI - Wildlife Animal Detection Web App

A modern AI-powered wildlife detection platform using **React + Vite + TailwindCSS** on the frontend and **FastAPI + YOLOv8** on the backend.

## Project Structure

```text
frontend/   # React + Vite + Tailwind UI
backend/    # FastAPI inference API
model/      # Example standalone model inference script
best_wildlife.pt
docker-compose.yml
```

## Features

- Upload image and detect animals
- Bounding box overlays with species labels and confidence percentages
- Detection statistics and species list
- Detection history (saved in browser localStorage)
- Download annotated image
- Dark/light mode toggle
- Responsive UI with animated landing page
- FastAPI `/predict` endpoint with structured JSON output

## Backend API

- `POST /predict`
- Request: `multipart/form-data` with `file`
- Response JSON:
  - `detections[]` with `label`, `confidence`, `bbox`
  - `statistics.detected_count`
  - `statistics.unique_species`
  - `annotated_image_base64`

## Local Run Instructions

### 1) Backend

```bash
cd backend
python -m venv .venv
# Windows:
.venv\Scripts\activate
# Linux/Mac:
# source .venv/bin/activate
pip install -r requirements.txt
uvicorn run:app --reload --host 0.0.0.0 --port 8000
```

### 2) Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173` and calls backend at `http://localhost:8000`.

## Docker Run

```bash
docker compose up --build
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:8000`

## Model Inference Example

```bash
python model/inference_example.py
```

This uses `best_wildlife.pt`, runs prediction on a sample image, and writes `model/example_output.jpg`.

## Notes

- Supported upload types: JPG, PNG, WEBP
- Default max upload size: 10MB
- Configure backend via env vars in `backend/.env`
