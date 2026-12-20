
import json
import joblib
import pandas as pd

from pathlib import Path

from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    classification_report,
    confusion_matrix
)

from src.preprocessing import clean_text


# ==========================================
# PROJECT PATHS
# ==========================================

ROOT_DIR = Path(__file__).resolve().parents[1]

DATA_PATH = ROOT_DIR / "data" / "sampled_game_reviews.jsonl"
MODEL_DIR = ROOT_DIR / "models"
RESULTS_DIR = ROOT_DIR / "results"

MODEL_DIR.mkdir(exist_ok=True)
RESULTS_DIR.mkdir(exist_ok=True)


# ==========================================
# LOAD DATA
# ==========================================

print("Loading dataset...")

df = pd.read_json(DATA_PATH, lines=True)

# Keep only the columns required for training
df = df[["overall", "reviewText"]].copy()

# Remove records without review text
df = df.dropna(subset=["reviewText"])

# Ensure review text is stored as a string
df["reviewText"] = df["reviewText"].astype(str)

# ==========================================
# GENERATE SENTIMENT LABELS
# ==========================================

# Ratings >= 4 are positive (1)
# Ratings < 4 are negative (0)

df["sentiment"] = (df["overall"] >= 4).astype(int)

print("\nSentiment distribution:")
print(df["sentiment"].value_counts())

# ==========================================
# TEXT PREPROCESSING
# ==========================================

print("\nCleaning review text...")

df["cleaned_text"] = df["reviewText"].apply(clean_text)

# Remove empty reviews after cleaning
df = df[df["cleaned_text"].str.strip() != ""]

X = df["cleaned_text"]
y = df["sentiment"]

# ==========================================
# TRAIN / TEST SPLIT
# ==========================================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

print(f"\nTraining samples: {len(X_train)}")
print(f"Testing samples: {len(X_test)}")

# ==========================================
# TF-IDF VECTORIZATION
# ==========================================

print("\nGenerating TF-IDF features...")

vectorizer = TfidfVectorizer(
    ngram_range=(1, 2),
    max_features=50000
)

X_train_tfidf = vectorizer.fit_transform(X_train)
X_test_tfidf = vectorizer.transform(X_test)

# ==========================================
# LOGISTIC REGRESSION
# ==========================================

print("\nTraining Logistic Regression...")

model = LogisticRegression(
    class_weight="balanced",
    max_iter=1000,
    random_state=42
)

model.fit(X_train_tfidf, y_train)

# ==========================================
# MODEL EVALUATION
# ==========================================

print("\nEvaluating model...")

predictions = model.predict(X_test_tfidf)

metrics = {
    "accuracy": accuracy_score(y_test, predictions),
    "precision": precision_score(
        y_test, predictions, zero_division=0
    ),
    "recall": recall_score(
        y_test, predictions, zero_division=0
    ),
    "f1_score": f1_score(
        y_test, predictions, zero_division=0
    )
}

print("\n========== MODEL METRICS ==========")

for metric, value in metrics.items():
    print(f"{metric}: {value:.4f}")

print("\n========== CLASSIFICATION REPORT ==========")
print(
    classification_report(
        y_test,
        predictions,
        target_names=["Negative", "Positive"],
        zero_division=0
    )
)

print("\n========== CONFUSION MATRIX ==========")
print(confusion_matrix(y_test, predictions))

# ==========================================
# FEATURE IMPORTANCE
# ==========================================

feature_names = vectorizer.get_feature_names_out()
coefficients = model.coef_[0]

feature_importance = pd.DataFrame({
    "feature": feature_names,
    "coefficient": coefficients
})

top_positive = feature_importance.nlargest(20, "coefficient")
top_negative = feature_importance.nsmallest(20, "coefficient")

print("\n========== TOP POSITIVE FEATURES ==========")
print(top_positive.to_string(index=False))

print("\n========== TOP NEGATIVE FEATURES ==========")
print(top_negative.to_string(index=False))

# ==========================================
# SAVE MODEL AND VECTORIZER
# ==========================================

joblib.dump(
    model,
    MODEL_DIR / "sentiment_model.pkl"
)

joblib.dump(
    vectorizer,
    MODEL_DIR / "tfidf_vectorizer.pkl"
)

with open(RESULTS_DIR / "model_metrics.json", "w") as file:
    json.dump(metrics, file, indent=4)

top_positive.to_csv(
    RESULTS_DIR / "top_positive_features.csv",
    index=False
)

top_negative.to_csv(
    RESULTS_DIR / "top_negative_features.csv",
    index=False
)

print("\nTraining completed successfully!")
print(f"Model saved to: {MODEL_DIR}")
print(f"Metrics saved to: {RESULTS_DIR}")
