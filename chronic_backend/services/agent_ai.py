# Simple rule-based chatbot logic
# Later you can replace this with OpenAI/HuggingFace models

def get_ai_response(message: str, user: str) -> str:
    msg = message.lower()
    if "headache" in msg:
        return "It might be due to dehydration or stress. Try drinking water and resting."
    elif "sugar" in msg or "diabetes" in msg:
        return "Please monitor your glucose levels regularly and maintain a healthy diet."
    elif "bp" in msg or "pressure" in msg:
        return "Keep track of your blood pressure and avoid excess salt."
    else:
        return f"Hello {user}, I recommend consulting your doctor for accurate medical advice."
