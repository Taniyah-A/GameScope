import os

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.sessions import SessionMiddleware

from database.database import init_db
from api.routes import reviews, analytics
from api import auth

load_dotenv()

SESSION_SECRET_KEY = os.getenv("SESSION_SECRET_KEY")

if not SESSION_SECRET_KEY:
    raise RuntimeError(
        "SESSION_SECRET_KEY is missing from the environment."
    )

app = FastAPI(
    title="Game Review Sentiment Analysis API",
    description=(
        "An API that uses Logistic Regression and TF-IDF "
        "to classify video game reviews as positive or negative."
    ),
    version="1.0.0"
)

# Frontend development origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Signed dashboard session cookie
app.add_middleware(
    SessionMiddleware,
    secret_key=SESSION_SECRET_KEY,
    session_cookie="gamescope_session",
    max_age=60 * 60 * 8,
    same_site="lax",
    https_only=False  # Local development only
)


@app.on_event("startup")
def startup_event():
    init_db()


@app.get("/")
def root():
    return {
        "message": "Game Review Sentiment Analysis API",
        "status": "online",
        "model": "Logistic Regression",
        "version": "1.0.0"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "model_loaded": (
            reviews.model is not None
            and reviews.vectorizer is not None
        )
    }


app.include_router(auth.router)
app.include_router(reviews.router)
app.include_router(analytics.router)