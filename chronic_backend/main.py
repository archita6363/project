from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.auth import router as auth_router
from routes.chat import router as chat_router

app = FastAPI(title="HealthSync Backend")

# Allow frontend HTML/JS to call backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # For dev, allow all. Restrict to domain in prod.
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routes
app.include_router(auth_router)
app.include_router(chat_router)

@app.get("/")
def home():
    return {"message": "HealthSync Backend Running 🚀"}
