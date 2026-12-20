from pathlib import Path

import joblib
from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from database.database import get_db
from database.models import Review
from src.preprocessing import clean_text


# --------------------------------------------------
# LOAD TRAINED MODEL AND VECTORIZER
# --------------------------------------------------

PROJECT_ROOT = Path(__file__).resolve().parents[2]

MODEL_PATH = PROJECT_ROOT / "models" / "sentiment_model.pkl"
VECTORIZER_PATH = PROJECT_ROOT / "models" / "tfidf_vectorizer.pkl"

model = joblib.load(MODEL_PATH)
vectorizer = joblib.load(VECTORIZER_PATH)


# --------------------------------------------------
# ROUTER
# --------------------------------------------------

router = APIRouter()


# --------------------------------------------------
# REQUEST VALIDATION
# --------------------------------------------------

class ReviewRequest(BaseModel):
    game_id: str = Field(
        ...,
        min_length=1,
        max_length=100
    )

    review: str = Field(
        ...,
        min_length=3,
        max_length=5000
    )


# --------------------------------------------------
# SENTIMENT PREDICTION AND DATABASE STORAGE
# --------------------------------------------------

@router.post("/predict")
def predict_sentiment(
    request: ReviewRequest,
    db: Session = Depends(get_db)
):
    cleaned_review = clean_text(request.review)

    if not cleaned_review:
        raise HTTPException(
            status_code=422,
            detail="Review must contain meaningful text."
        )

    review_vector = vectorizer.transform([cleaned_review])

    prediction = int(model.predict(review_vector)[0])
    probabilities = model.predict_proba(review_vector)[0]

    confidence = float(probabilities[prediction])

    sentiment = "Positive" if prediction == 1 else "Negative"

    new_review = Review(
        game_id=request.game_id,
        review_text=request.review,
        sentiment=sentiment,
        confidence=confidence
    )

    try:
        db.add(new_review)
        db.commit()
        db.refresh(new_review)

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Unable to save review."
        )

    return {
        "review_id": new_review.id,
        "game_id": new_review.game_id,
        "sentiment": sentiment,
        "prediction": prediction,
        "confidence": round(confidence, 4),
        "confidence_percentage": round(confidence * 100, 2),
        "message": "Review analyzed and saved successfully."
    }


# --------------------------------------------------
# RETRIEVE GAME REVIEWS
# --------------------------------------------------

@router.get("/games/{game_id}/reviews")
def get_game_reviews(
    game_id: str,
    sentiment: str | None = None,
    skip: int = Query(default=0, ge=0),
    limit: int = Query(default=50, ge=1, le=100),
    db: Session = Depends(get_db)
):
    query = (
        db.query(Review)
        .filter(Review.game_id == game_id)
    )

    if sentiment:
        sentiment = sentiment.capitalize()

        if sentiment not in ["Positive", "Negative"]:
            raise HTTPException(
                status_code=400,
                detail="Sentiment must be Positive or Negative."
            )

        query = query.filter(Review.sentiment == sentiment)

    total_reviews = query.count()

    reviews = (
        query
        .order_by(Review.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )

    return {
        "game_id": game_id,
        "sentiment_filter": sentiment,
        "total_matching_reviews": total_reviews,
        "reviews": [
            {
                "review_id": review.id,
                "review_text": review.review_text,
                "sentiment": review.sentiment,
                "confidence": review.confidence,
                "created_at": review.created_at.isoformat()
            }
            for review in reviews
        ]
    }
