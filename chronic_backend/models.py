from pydantic import BaseModel

# Common user schema
class User(BaseModel):
    username: str
    password: str
    role: str   # "patient" or "doctor"

# Chat schema
class ChatRequest(BaseModel):
    user: str
    message: str
