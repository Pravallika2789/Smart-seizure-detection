from eeg_loader import load_eeg
from features import extract_features

def predict_seizure(file_path):
    raw = load_eeg(file_path)
    features = extract_features(raw)

    confidence = min(
        95.0,
        (features["mean"] + features["std"]) * 10.0
    )

    confidence = float(round(confidence, 2))

    return {
        "seizure_detected": bool(confidence > 80),
        "confidence": confidence,
        "features": {
            "mean": float(features["mean"]),
            "std": float(features["std"]),
            "max": float(features["max"])
        }
    }
