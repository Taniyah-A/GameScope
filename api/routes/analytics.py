from datetime import datetime, timedelta

from fastapi import APIRouter, Depends, Query
from sqlalchemy import func
from sqlalchemy.orm import Session

from database.database import get_db
from database.models import Review
from api.auth import verify_dashboard_session


# --------------------------------------------------
# ROUTER
# --------------------------------------------------

router = APIRouter(
    dependencies=[Depends(verify_dashboard_session)]
)


# --------------------------------------------------
# GAME ANALYTICS
# --------------------------------------------------

@router.get("/games/{game_id}/analytics")
def get_game_analytics(
    game_id: str,
    db: Session = Depends(get_db)
):
    reviews = (
        db.query(Review)
        .filter(Review.game_id == game_id)
        .all()
    )

    total_reviews = len(reviews)

    positive_reviews = sum(
        1 for review in reviews
        if review.sentiment == "Positive"
    )

    negative_reviews = sum(
        1 for review in reviews
        if review.sentiment == "Negative"
    )

    average_confidence = (
        sum(review.confidence for review in reviews) / total_reviews
        if total_reviews else 0
    )

    return {
        "game_id": game_id,
        "total_reviews": total_reviews,
        "positive_reviews": positive_reviews,
        "negative_reviews": negative_reviews,
        "positive_percentage": round(
            positive_reviews / total_reviews * 100, 2
        ) if total_reviews else 0,
        "negative_percentage": round(
            negative_reviews / total_reviews * 100, 2
        ) if total_reviews else 0,
        "average_confidence": round(average_confidence, 4)
    }


# --------------------------------------------------
# ALL-GAME ANALYTICS
# --------------------------------------------------

@router.get("/analytics")
def get_all_game_analytics(
    db: Session = Depends(get_db)
):
    games = db.query(Review.game_id).distinct().all()

    results = []

    for (game_id,) in games:
        reviews = (
            db.query(Review)
            .filter(Review.game_id == game_id)
            .all()
        )

        total_reviews = len(reviews)

        positive_reviews = sum(
            1 for review in reviews
            if review.sentiment == "Positive"
        )

        negative_reviews = sum(
            1 for review in reviews
            if review.sentiment == "Negative"
        )

        results.append({
            "game_id": game_id,
            "total_reviews": total_reviews,
            "positive_reviews": positive_reviews,
            "negative_reviews": negative_reviews,
            "positive_percentage": round(
                positive_reviews / total_reviews * 100, 2
            ) if total_reviews else 0,
            "negative_percentage": round(
                negative_reviews / total_reviews * 100, 2
            ) if total_reviews else 0
        })

    return {
        "total_games": len(results),
        "games": results
    }


# --------------------------------------------------
# DAILY SENTIMENT TRENDS
# --------------------------------------------------

@router.get("/games/{game_id}/trends")
def get_game_sentiment_trends(
    game_id: str,
    days: int = Query(default=30, ge=1, le=365),
    db: Session = Depends(get_db)
):
    end_date = datetime.utcnow().date()
    start_date = end_date - timedelta(days=days - 1)

    start_datetime = datetime.combine(
        start_date,
        datetime.min.time()
    )

    daily_results = (
        db.query(
            func.date(Review.created_at).label("review_date"),
            Review.sentiment,
            func.count(Review.id).label("total")
        )
        .filter(Review.game_id == game_id)
        .filter(Review.created_at >= start_datetime)
        .group_by(
            func.date(Review.created_at),
            Review.sentiment
        )
        .all()
    )

    trends = {}

    for i in range(days):
        current_date = start_date + timedelta(days=i)

        trends[current_date.isoformat()] = {
            "date": current_date.isoformat(),
            "positive_reviews": 0,
            "negative_reviews": 0,
            "total_reviews": 0
        }

    for result in daily_results:
        review_date = result.review_date

        if review_date not in trends:
            continue

        if result.sentiment == "Positive":
            trends[review_date]["positive_reviews"] = result.total

        elif result.sentiment == "Negative":
            trends[review_date]["negative_reviews"] = result.total

        trends[review_date]["total_reviews"] += result.total

    return {
        "game_id": game_id,
        "period_days": days,
        "start_date": start_date.isoformat(),
        "end_date": end_date.isoformat(),
        "daily_trends": list(trends.values())
    }


# --------------------------------------------------
# DASHBOARD OVERVIEW
# --------------------------------------------------

@router.get("/dashboard/overview")
def get_dashboard_overview(
    db: Session = Depends(get_db)
):
    total_reviews = db.query(Review).count()

    positive_reviews = (
        db.query(Review)
        .filter(Review.sentiment == "Positive")
        .count()
    )

    negative_reviews = (
        db.query(Review)
        .filter(Review.sentiment == "Negative")
        .count()
    )

    total_games = (
        db.query(Review.game_id)
        .distinct()
        .count()
    )

    average_confidence = db.query(
        func.avg(Review.confidence)
    ).scalar() or 0

    return {
        "total_games": total_games,
        "total_reviews": total_reviews,
        "positive_reviews": positive_reviews,
        "negative_reviews": negative_reviews,
        "positive_percentage": round(
            positive_reviews / total_reviews * 100, 2
        ) if total_reviews else 0,
        "negative_percentage": round(
            negative_reviews / total_reviews * 100, 2
        ) if total_reviews else 0,
        "average_confidence": round(average_confidence, 4)
    }