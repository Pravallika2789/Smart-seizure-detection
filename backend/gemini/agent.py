import google.generativeai as genai

genai.configure(api_key="YOUR_API_KEY")

model = genai.GenerativeModel("gemini-1.5-pro")

def explain(result):
    prompt = f"""
You are a medical AI assistant.

Seizure Detected: {result['seizure_detected']}
Confidence: {result['confidence']}%

Explain the result simply.
Add a disclaimer that this is not a diagnosis.
"""
    response = model.generate_content(prompt)
    return response.text
