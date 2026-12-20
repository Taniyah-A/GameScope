import pandas as pd
import json

DATA_PATH = "data/sampled_game_reviews.jsonl"

# Load the existing sampled dataset
df = pd.read_json(DATA_PATH, lines=True)

print("\n========== DATASET OVERVIEW ==========")

print(f"Number of reviews: {len(df)}")
print(f"Number of columns: {len(df.columns)}")

print("\n========== COLUMN NAMES ==========")
print(df.columns.tolist())

print("\n========== DATA TYPES ==========")
print(df.dtypes)

print("\n========== FIRST FIVE REVIEWS ==========")
print(df.head())

print("\n========== MISSING VALUES ==========")
print(df.isnull().sum())

print("\n========== DATASET INFORMATION ==========")
print(df.info())