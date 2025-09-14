from fastapi import APIRouter
from models import ChatRequest
from services.ai_agent import get_ai_response

router = APIRouter(prefix="/chat", tags=["Chatbot"])

@router.post("/")
def chat(request: ChatRequest):
    reply = get_ai_response(request.message, request.user)
    return {"reply": reply}
