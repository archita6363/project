from fastapi import APIRouter
from pydantic import BaseModel
from services.agent_ai import get_ai_response

router = APIRouter(prefix="/chat", tags=["Chatbot"])

class ChatRequest(BaseModel):
    user: str
    message: str

@router.post("/")
def chat(request: ChatRequest):
    reply = get_ai_response(request.message, request.user)
    return {"reply": reply}