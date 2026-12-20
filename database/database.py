from pathlib import Path

from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker


# --------------------------------------------------
# 1. DATABASE CONFIGURATION
# --------------------------------------------------

PROJECT_ROOT = Path(__file__).resolve().parent.parent

DATABASE_DIR = PROJECT_ROOT / "database"
DATABASE_DIR.mkdir(parents=True, exist_ok=True)

DATABASE_PATH = DATABASE_DIR / "game_reviews.db"

DATABASE_URL = f"sqlite:///{DATABASE_PATH.as_posix()}"


# --------------------------------------------------
# 2. DATABASE ENGINE
# --------------------------------------------------

engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False}
)


# --------------------------------------------------
# 3. DATABASE SESSION
# --------------------------------------------------

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)


# --------------------------------------------------
# 4. BASE MODEL
# --------------------------------------------------

Base = declarative_base()


# --------------------------------------------------
# 5. DATABASE INITIALIZATION
# --------------------------------------------------

def init_db():
    Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()

if __name__ == "__main__":
    from database import models

    init_db()

    print("Database initialized successfully!")
    print(f"Database location: {DATABASE_PATH}")
