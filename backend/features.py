import numpy as np

def extract_features(raw):
    """
    Convert EEG signal into simple numeric features
    """
    data = raw.get_data()  # shape: (channels, time)

    # Simple features
    mean_amplitude = np.mean(np.abs(data))
    std_amplitude = np.std(data)
    max_amplitude = np.max(np.abs(data))

    return {
        "mean": mean_amplitude,
        "std": std_amplitude,
        "max": max_amplitude
    }
