

# 🧠 Smart Seizure Detection System with Agentic AI

##  Overview

The **Smart Seizure Detection System** is a full-stack web application designed for **EEG-based seizure detection and explainable AI insights**.

It enables users to upload EEG data and receive:

* Seizure likelihood predictions
* Confidence scores
* **Human-readable, clinically contextual explanations** powered by Agentic AI

⚠️ This system is intended for **educational and research purposes only** and is **not a substitute for professional medical diagnosis**.

---

## ✨ Key Features
<img width="1920" height="1020" alt="Screenshot 2026-03-17 200053" src="https://github.com/user-attachments/assets/e3ce48ed-8ccc-4621-ba2e-c0723218c5a5" />
* EEG file upload and preprocessing
 <img width="1920" height="1020" alt="Screenshot 2026-03-17 200305" src="https://github.com/user-attachments/assets/a30a1d9c-5d61-4833-8720-f06178f37e5d" />
* Automated seizure detection with confidence scoring
<img width="1920" height="1020" alt="Screenshot 2026-03-17 200319" src="https://github.com/user-attachments/assets/963757a9-f8cb-4d7d-b6dd-f8c38e8d99ac" />
* Explainable AI using Agentic AI (LLM-based interpretation)
<img width="1920" height="1020" alt="Screenshot 2026-03-17 200342" src="https://github.com/user-attachments/assets/68168548-be65-43c7-bef2-6fbd53f52d90" />

* Full-stack architecture (FastAPI + React)
* Modular and scalable system design

---

## System Architecture

| Layer                    | Technology Stack                    |
| ------------------------ | ----------------------------------- |
| **Frontend**             | React + Vite                        |
| **Backend**              | FastAPI (Python)                    |
| **EEG Processing**       | MNE-Python, NumPy                   |
| **Prediction Module**    | Machine Learning / Neuromorphic SNN |
| **Explainability Layer** | Google Gemini (Agentic AI)          |

---

## 🧠 Role of Agentic AI

The Agentic AI module is designed strictly for **interpretation and explainability**, not prediction.

It:

* Translates model outputs into **user-friendly explanations**
* Provides **clinically safe contextual insights**
* Enhances transparency and trust in AI decisions
* Acts as a **decision-support assistant**

✅ This separation ensures:

* Reliability of predictions
* Ethical AI usage
* Clear system boundaries

---

## ⚙️ How It Works
![alt text](image-1.png)
1. User uploads an EEG file (`.edf`)
![alt text](image-1.png)
2. Backend preprocesses signals and extracts features
3. Agentic AI generates an explanation
4. Results are displayed on the dashboard
![alt text](image-2.png)
![alt text](image-3.png)
---

## ⚠️ Disclaimer

This project is:

* ❌ Not a certified medical device
* ❌ Not intended for clinical diagnosis
* ✅ Designed for **academic research and learning purposes only**

Always consult a qualified healthcare professional for medical concerns.

---

## Future Enhancements

* Real-time EEG streaming support
* CNN / Deep Spiking Neural Network (DSNN) models
* Advanced EEG waveform visualization
* Multi-agent medical reasoning system
* Report generation and export features

---

## ⭐ Contribution & Feedback

Contributions, suggestions, and feedback are welcome!
Feel free to fork, open issues, or submit pull requests.

---
