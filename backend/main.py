from fastapi import FastAPI, UploadFile, File
from predict import predict_seizure
import shutil
import os

app = FastAPI()

UPLOAD_DIR = "data"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@app.get("/")
def home():
    return {"message": "Backend is working"}

@app.post("/upload")
def upload_eeg(file: UploadFile = File(...)):
    file_path = os.path.join(UPLOAD_DIR, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    result = predict_seizure(file_path)

    return result
