# Wildlife Animal Detection Using YOLOv8

## Project Report

### 1. Abstract

This project presents an AI-powered wildlife animal detection system designed to identify animals from uploaded images using a deep learning object detection model. The system combines a trained YOLOv8 model with a FastAPI backend and a React-based frontend to create a complete end-to-end application. Users can upload images, run inference, and view the detected animal species along with confidence scores and bounding boxes.

The application is built to support practical wildlife monitoring use cases such as biodiversity observation, animal identification, educational demonstrations, and preliminary support for conservation-related analysis. The trained model in this project is configured to detect 20 wildlife classes, including tiger, lion, leopard, elephant, bear, wolf, deer, wild boar, gorilla, fox, zebra, giraffe, cheetah, moose, jaguar, hippopotamus, kangaroo, crocodile, panda, and camel.

The backend handles model inference and image validation, while the frontend provides an interactive user interface for image upload, result visualization, and local detection history. The project demonstrates the application of computer vision and full-stack software engineering to wildlife detection in a practical and user-friendly way.

### 2. Introduction

Wildlife monitoring plays an important role in ecological research, conservation planning, forest management, and public awareness. Traditional methods of observing and identifying animals are often time-consuming, expensive, and dependent on expert interpretation. With the growth of deep learning, object detection models can now automate the process of recognizing animals in images with high speed and useful accuracy.

This project focuses on developing a wildlife animal detection platform that can detect multiple animal species from static images. The core of the system is based on YOLOv8, a modern object detection algorithm known for fast inference and strong real-time performance. To make the model accessible to end users, the project integrates the trained model into a web application using FastAPI for backend services and React for the frontend interface.

The result is a complete application that not only performs detection but also provides an intuitive interface to upload images, review results, and visualize bounding boxes. This makes the project suitable as an academic mini project, major project, or portfolio project in the field of artificial intelligence and web-based deployment.

### 3. Problem Statement

Manual wildlife identification from images is difficult when the dataset is large or when quick decisions are needed. Human observation can be inconsistent, and expert review is not always available. There is a need for an automated system that can detect and classify wildlife animals from images accurately and present the results in an easy-to-use interface.

This project addresses that problem by building a deep learning-based detection system capable of identifying animals in uploaded images and presenting the results in a clear visual format.

### 4. Objectives

The main objectives of this project are:

- To build an automated wildlife animal detection system using deep learning.
- To train and deploy a YOLOv8-based model for multi-class animal detection.
- To create a backend API for inference using FastAPI.
- To design a responsive frontend interface for uploading images and viewing results.
- To display bounding boxes, labels, confidence values, and summary statistics for detections.
- To maintain a simple detection history on the client side for improved user experience.

### 5. Scope of the Project

The scope of this project includes image-based wildlife detection through a web application. The system accepts image files in JPG, PNG, and WEBP formats and processes them using the trained detection model. The output includes the detected animals, their confidence values, bounding box coordinates, and an annotated image.

The current version is limited to inference on uploaded images and the 20 animal classes included in the training dataset. It does not yet include live video detection, cloud deployment, user authentication, database storage, or retraining through the web interface.

### 6. Technologies Used

The following technologies and tools are used in the project:

- Python for backend development and model integration
- YOLOv8 using the Ultralytics library for object detection
- FastAPI for REST API development
- OpenCV and NumPy for image decoding and processing
- Pydantic for request and response validation
- React with Vite for frontend development
- Tailwind CSS for UI styling
- Axios for frontend-backend communication
- Docker and Docker Compose for containerized deployment

### 7. System Architecture

The project follows a full-stack architecture with three major parts:

1. Frontend Layer  
   The frontend provides the user interface where images can be uploaded and detection results are displayed. It is built with React and Vite.

2. Backend Layer  
   The backend is developed with FastAPI. It validates uploaded files, loads the trained YOLOv8 model, performs inference, and returns the results as structured JSON.

3. Model Layer  
   The trained model file `best_wildlife.pt` is used for inference. The model predicts object classes, confidence scores, and bounding box coordinates for each animal detected in an image.

Overall workflow:

- The user uploads an image from the frontend.
- The image is sent to the backend through the `/predict` API endpoint.
- The backend validates file type and size.
- The YOLOv8 model runs inference on the image.
- The backend prepares detection data and an annotated output image.
- The frontend displays the detected species, confidence values, and annotated image.

### 8. Dataset Description

The dataset used in this project is stored in YOLO format under `final_dataset_v2`. Based on the available project files, the dataset configuration defines:

- Number of classes: 20
- Training images: 14,198
- Validation images: 2,287

The class labels defined in the dataset are:

`tiger`, `lion`, `leopard`, `elephant`, `bear`, `wolf`, `deer`, `wildboar`, `gorilla`, `fox`, `zebra`, `giraffe`, `cheetah`, `moose`, `jaguar`, `hippopotamus`, `kangaroo`, `crocodile`, `panda`, `camel`

The dataset is organized into:

- `train/images`
- `train/labels`
- `valid/images`
- `valid/labels`

Each image has a corresponding label file containing bounding box annotations in YOLO format. This structure is suitable for training object detection models such as YOLOv8.

### 9. Model and Methodology

This project uses YOLOv8 for object detection. YOLO, which stands for "You Only Look Once," is a single-stage object detection algorithm that predicts class labels and bounding boxes in one forward pass. This makes it highly suitable for efficient and near real-time detection.

#### 9.1 Training Concept

Although the training script is not included in the current root-level application code, the presence of the trained model file `best_wildlife.pt` and the dataset configuration shows that the model was trained on the custom wildlife dataset with 20 classes. In a typical YOLOv8 training workflow:

- Images and annotation files are prepared in YOLO format.
- A `data.yaml` file defines class names and dataset paths.
- The model is trained on the dataset for multiple epochs.
- The best-performing weights are saved as `best_wildlife.pt`.

#### 9.2 Inference Flow

The backend inference process is implemented through the model service:

- Uploaded image bytes are converted into a NumPy buffer.
- OpenCV decodes the image into matrix form.
- The YOLO model predicts detections using configurable thresholds.
- Bounding boxes, confidence values, and class labels are extracted.
- The result image is annotated with bounding boxes.
- The annotated image is encoded into Base64 and returned to the frontend.

#### 9.3 Configured Thresholds

From the backend configuration, the system currently uses:

- Confidence threshold: `0.25`
- IoU threshold: `0.45`
- Maximum upload size: `10 MB`

These values help balance sensitivity, overlap handling, and safe file upload control.

### 10. Backend Implementation

The backend is implemented using FastAPI. The API provides:

- `GET /health` to verify whether the service is running
- `POST /predict` to upload an image and receive detection results

The backend performs the following tasks:

- Validates supported file types
- Checks file size limits
- Loads the trained YOLO model
- Runs prediction on the uploaded image
- Returns detection details and annotated output image

The response schema includes:

- `detections`
- `statistics.detected_count`
- `statistics.unique_species`
- `annotated_image_base64`

This structured response format makes the API clean, reusable, and easy to connect with the frontend.

### 11. Frontend Implementation

The frontend is built using React and Vite. According to the project setup, it includes multiple pages and reusable components to improve usability and presentation.

Key frontend features include:

- Image upload interface
- Display of detected species and confidence percentages
- Visualization of bounding boxes on images
- Detection statistics and species summary
- Detection history stored using browser localStorage
- Download option for the annotated image
- Dark/light mode support
- Responsive layout for different screen sizes

This frontend layer makes the model accessible to non-technical users and improves the practical value of the project.

### 12. Output Description

When a user uploads an image, the system returns:

- Animal names detected in the image
- Confidence score for each detection
- Bounding box coordinates
- Total number of detections
- Unique species present in the image
- Annotated output image with labels and boxes

This gives both numerical and visual output, which is useful for demonstration, user trust, and result interpretation.

### 13. Advantages of the Project

The major advantages of this project are:

- Automates animal detection from images
- Supports multiple wildlife classes
- Uses a modern deep learning model with fast inference
- Provides a complete web-based interface
- Produces annotated visual output for better understanding
- Easy to extend for additional classes or deployment environments

### 14. Limitations

The current project also has some limitations:

- Detection is limited to the 20 trained classes
- Accuracy depends on the quality and diversity of the dataset
- No training metrics, confusion matrix, or evaluation charts are stored in the current repository snapshot
- Static image upload is supported, but live webcam or video stream detection is not yet included
- No database integration for long-term record storage
- Performance in low-light, occluded, or highly cluttered scenes may vary

### 15. Future Enhancements

The project can be improved further in the following ways:

- Add live video or webcam-based detection
- Expand the dataset with more wildlife species
- Improve model performance through more training and augmentation
- Add user authentication and cloud deployment
- Store detection history in a database
- Support geotagging or forest-region mapping features
- Integrate alert systems for rare or dangerous animal detection
- Add model evaluation dashboards and performance reports

### 16. Conclusion

This project successfully demonstrates the design and implementation of a wildlife animal detection system using YOLOv8, FastAPI, and React. It brings together machine learning, backend API development, and frontend design into a single practical application. The system can identify 20 animal classes from uploaded images and present the results clearly through bounding boxes, labels, confidence scores, and summary statistics.

The project is a strong example of applying deep learning to a real-world domain such as wildlife monitoring and conservation support. With further enhancement, it can be extended into a more advanced platform for research, surveillance, ecological observation, and educational use.

### 17. References

1. Ultralytics YOLO Documentation
2. FastAPI Documentation
3. React Documentation
4. OpenCV Documentation
5. NumPy Documentation
6. Tailwind CSS Documentation

### 18. Appendix: Project Files Observed

Important files and folders used to prepare this report:

- `best_wildlife.pt`
- `final_dataset_v2/data.yaml`
- `backend/app/main.py`
- `backend/app/model_service.py`
- `backend/app/config.py`
- `backend/app/schemas.py`
- `backend/requirements.txt`
- `frontend/package.json`
- `README.md`
- `run.py`

### 19. Customization Notes

You can further personalize this report by adding:

- Student name
- Roll number
- Department
- College name
- Guide or faculty name
- Academic year
- Screenshots of the application
- Training results such as mAP, precision, recall, and loss graphs if available

If you have a reference report from another project, this report can be reformatted to match that structure very easily.
