from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests

app = FastAPI()

#CORE part
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

#travel plan
class TravelRequest(BaseModel):
    budget: str
    days: int
    interest: str

@app.post("/plan")
def generate_plan(req: TravelRequest):
    plan = []

    if req.interest == "beach":
        plan = ["Day 1: Baga Beach", "Day 2: Anjuna Beach"]
    elif req.interest == "adventure":
        plan = ["Day 1: Scuba Diving", "Day 2: Parasailing"]
    else:
        plan = ["Day 1: Local Food Tour", "Day 2: Beach Cafes"]

    return {
        "itinerary": plan,
        "tips": ["Avoid overpriced taxis", "Go early morning"],
        "hidden_gems": ["Butterfly Beach", "Divar Island"]
    }

#Ai chat bot

class ChatRequest(BaseModel):
    message: str

API_KEY = "PASTE_YOUR_OPENAI_KEY_HERE"

@app.post("/chat")
def chat(req: ChatRequest):
    response = requests.post(
        "https://api.openai.com/v1/chat/completions",
        headers={
            "Authorization": f"Bearer {API_KEY}",
            "Content-Type": "application/json"
        },
        json={
            "model": "gpt-4o-mini",
            "messages": [
                {"role": "system", "content": "You are a smart travel assistant for Goa."},
                {"role": "user", "content": req.message}
            ]
        }
    )

    return response.json()["choices"][0]["message"]