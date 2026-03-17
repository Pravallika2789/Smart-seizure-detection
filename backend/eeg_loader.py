import mne

def load_eeg(file_path):
    print("Loading EEG file...")
    raw = mne.io.read_raw_edf(file_path, preload=True)
    raw.filter(0.5, 40)
    print("EEG loaded successfully")
    return raw
