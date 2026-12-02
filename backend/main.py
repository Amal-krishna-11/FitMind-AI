import os
import json
import sqlite3
from datetime import datetime, timedelta, timezone
from fastapi import FastAPI, HTTPException, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from google import genai
from google.genai import types
import bcrypt
import jwt

load_dotenv()

app = FastAPI(title="FitMind AI Backend")

allowed_origins = [
    "http://localhost:3000",
    "https://fit-mind-ai-xi.vercel.app",
]
if os.getenv("FRONTEND_URL"):
    frontend_url = os.getenv("FRONTEND_URL").strip().rstrip("/")
    if frontend_url and frontend_url not in allowed_origins:
        allowed_origins.append(frontend_url)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
JWT_SECRET = os.getenv("JWT_SECRET", "fitmind-super-secret-jwt-key-2026")
DB_PATH = os.path.join(os.path.dirname(__file__), "fitmind.db")


def init_db():
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                password_hash TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS saved_plans (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_email TEXT NOT NULL,
                assessment_json TEXT NOT NULL,
                plan_json TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )


init_db()


# --- Pydantic Models ---
class SignupRequest(BaseModel):
    name: str
    email: str
    password: str


class LoginRequest(BaseModel):
    email: str
    password: str


class UserAssessment(BaseModel):
    age: int
    weightKg: float
    heightCm: float
    goal: str
    level: str
    daysPerWeek: int
    dietPreference: str


class Exercise(BaseModel):
    name: str
    sets: str
    reps: str
    rest: str


class WorkoutDay(BaseModel):
    day: str
    focus: str
    exercises: list[Exercise]


class MealItem(BaseModel):
    meal: str
    items: str
    calories: int
    protein: str


class YogaPose(BaseModel):
    name: str
    sanskrit: str
    duration: str
    benefit: str


class GeneratedFitnessPlan(BaseModel):
    calories: int
    proteinGrams: int
    workouts: list[WorkoutDay]
    meals: list[MealItem]
    yoga: list[YogaPose]


class SavePlanRequest(BaseModel):
    assessment: UserAssessment
    plan: GeneratedFitnessPlan


class ChatRequest(BaseModel):
    message: str
    goal: str = "muscle-gain"
    dietPreference: str = "non-veg"


# --- Auth Helpers ---
def create_token(email: str, name: str) -> str:
    payload = {
        "sub": email,
        "name": name,
        "exp": datetime.now(timezone.utc) + timedelta(days=7),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm="HS256")


def get_current_user_email(authorization: str | None) -> str:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing or invalid token")
    token = authorization.split(" ", 1)[1]
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=["HS256"])
        return payload["sub"]
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid or expired token")


# --- Routes ---
@app.get("/api/health")
def health_check():
    return {"status": "FitMind AI FastAPI online"}


@app.post("/api/auth/signup")
def signup(req: SignupRequest):
    email = req.email.strip().lower()
    if len(req.password) < 6:
        raise HTTPException(status_code=400, detail="Password must be at least 6 characters")

    pw_hash = bcrypt.hashpw(req.password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")
    now = datetime.now(timezone.utc).isoformat()

    try:
        with sqlite3.connect(DB_PATH) as conn:
            conn.execute(
                "INSERT INTO users (name, email, password_hash, created_at) VALUES (?, ?, ?, ?)",
                (req.name.strip(), email, pw_hash, now),
            )
    except sqlite3.IntegrityError:
        raise HTTPException(status_code=400, detail="Email is already registered")

    token = create_token(email, req.name.strip())
    return {"token": token, "user": {"name": req.name.strip(), "email": email}}


@app.post("/api/auth/login")
def login(req: LoginRequest):
    email = req.email.strip().lower()
    with sqlite3.connect(DB_PATH) as conn:
        row = conn.execute(
            "SELECT name, password_hash FROM users WHERE email = ?", (email,)
        ).fetchone()

    if not row or not bcrypt.checkpw(req.password.encode("utf-8"), row[1].encode("utf-8")):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    token = create_token(email, row[0])
    return {"token": token, "user": {"name": row[0], "email": email}}


@app.post("/api/plans/save")
def save_plan(req: SavePlanRequest, authorization: str | None = Header(default=None)):
    email = get_current_user_email(authorization)
    now = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")

    with sqlite3.connect(DB_PATH) as conn:
        cursor = conn.execute(
            "INSERT INTO saved_plans (user_email, assessment_json, plan_json, created_at) VALUES (?, ?, ?, ?)",
            (email, req.assessment.model_dump_json(), req.plan.model_dump_json(), now),
        )
        plan_id = cursor.lastrowid

    return {"id": plan_id, "created_at": now, "message": "Protocol saved to your profile"}


@app.get("/api/plans")
def list_plans(authorization: str | None = Header(default=None)):
    email = get_current_user_email(authorization)
    with sqlite3.connect(DB_PATH) as conn:
        rows = conn.execute(
            "SELECT id, assessment_json, plan_json, created_at FROM saved_plans WHERE user_email = ? ORDER BY id DESC",
            (email,),
        ).fetchall()

    return {
        "plans": [
            {
                "id": r[0],
                "assessment": json.loads(r[1]),
                "plan": json.loads(r[2]),
                "created_at": r[3],
            }
            for r in rows
        ]
    }


@app.post("/api/generate-plan", response_model=GeneratedFitnessPlan)
def generate_plan(user: UserAssessment):
    target_days = min(max(user.daysPerWeek, 1), 7)

    level_guidance = {
        "beginner": "Focus on foundational compound movements, machine/bodyweight stability, 3 sets per exercise, 10-15 reps, and 60-90s rest.",
        "intermediate": "Use progressive overload with compound + isolation exercises, 3-4 sets per exercise, 8-12 reps, and 60-90s rest.",
        "advanced": "Program high-volume intensity techniques, heavy compounds + targeted hypertrophy work, 4-5 sets per exercise, 6-12 reps, and structured rest periods.",
    }.get(user.level.lower(), "Calibrate volume, intensity, and exercise complexity strictly to their experience level.")

    prompt = f"""
    You are an elite strength & conditioning coach, sports nutritionist, and yoga therapist.
    Create a personalized fitness plan for:
    - Age: {user.age}
    - Weight: {user.weightKg} kg
    - Height: {user.heightCm} cm
    - Goal: {user.goal}
    - Experience Level: {user.level} ({level_guidance})
    - Training Frequency: {target_days} days/week
    - Diet Preference: {user.dietPreference} (include practical Indian and global high-protein meal options)

    Strict Requirements:
    1. Exact daily calorie and protein targets calibrated for {user.goal}.
    2. Return EXACTLY {target_days} workout days in the `workouts` array (labeled "Day 1" through "Day {target_days}"), never fewer and never more, with 4-6 exercises per day tailored strictly to a {user.level} trainee.
    3. Return 4 daily meals (Breakfast, Lunch, Pre-Workout, Dinner) matching their diet preference and macros.
    4. Return 4 targeted recovery yoga poses with Sanskrit names, hold durations, and physiological benefits.
    """

    try:
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                response_schema=GeneratedFitnessPlan,
                temperature=0.7,
            ),
        )
        return GeneratedFitnessPlan.model_validate_json(response.text)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/chat")
def fitness_chat(req: ChatRequest):
    system_prompt = (
        f"You are FitMind AI, an expert strength & conditioning coach and sports nutritionist. "
        f"The user's current goal is '{req.goal}' and diet preference is '{req.dietPreference}'. "
        f"Give concise, practical, actionable answers in 3-5 bullet points or short paragraphs."
    )
    try:
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=f"{system_prompt}\n\nUser Question: {req.message}",
        )
        return {"reply": response.text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))