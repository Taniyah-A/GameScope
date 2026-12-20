
import joblib

from src.preprocessing import clean_text

# Load the saved model and TF-IDF vectorizer
model = joblib.load("models/sentiment_model.pkl")
vectorizer = joblib.load("models/tfidf_vectorizer.pkl")

# Test reviews
reviews = [
    "This game is absolutely amazing. I love the gameplay!",
    "This game is boring and a complete waste of time.",
    "The graphics are beautiful, but the gameplay is terrible."
]

# Apply the same preprocessing used during training
cleaned_reviews = [clean_text(review) for review in reviews]

# Transform reviews into TF-IDF features
review_vectors = vectorizer.transform(cleaned_reviews)

# Generate predictions and probabilities
predictions = model.predict(review_vectors)
probabilities = model.predict_proba(review_vectors)

# Display results
for review, prediction, probability in zip(
    reviews, predictions, probabilities
):
    sentiment = "Positive" if prediction == 1 else "Negative"
    confidence = probability[prediction] * 100

    print(f"\nReview: {review}")
    print(f"Sentiment: {sentiment}")
    print(f"Confidence: {confidence:.2f}%")
