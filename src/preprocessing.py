import re
import nltk

from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer


def download_nltk_resources():
    """Download the language resources required by preprocessing."""
    nltk.download("stopwords", quiet=True)
    nltk.download("wordnet", quiet=True)
    nltk.download("omw-1.4", quiet=True)


download_nltk_resources()

STOP_WORDS = set(stopwords.words("english"))
LEMMATIZER = WordNetLemmatizer()


def clean_text(text: str) -> str:
    """
    Clean review text using the preprocessing approach
    documented in the original 2025 project.
    """

    if not isinstance(text, str):
        return ""

    # Convert text to lowercase
    text = text.lower()

    # Remove hashtags
    text = re.sub(r"#\w+", "", text)

    # Remove numbers
    text = re.sub(r"\d+", "", text)

    # Remove punctuation and special characters
    text = re.sub(r"[^a-zA-Z\s]", " ", text)

    # Normalize whitespace
    text = re.sub(r"\s+", " ", text).strip()

    # Tokenize using whitespace
    words = text.split()

    # Remove English stopwords
    words = [word for word in words if word not in STOP_WORDS]

    # Lemmatize remaining words
    words = [LEMMATIZER.lemmatize(word) for word in words]

    return " ".join(words)
