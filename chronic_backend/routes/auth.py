from fastapi import APIRouter
from models import User
from database import users_db

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/signup")
def signup(user: User):
    if user.username in users_db:
        return {"error": "User already exists"}
    users_db[user.username] = {"password": user.password, "role": user.role}
    return {"message": "Signup successful!"}

@router.post("/login")
def login(user: User):
    if user.username not in users_db:
        return {"error": "User not found"}
    if users_db[user.username]["password"] != user.password:
        return {"error": "Invalid password"}
    return {"message": "Login successful", "role": users_db[user.username]["role"]}
