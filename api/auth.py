import os

from dotenv import load_dotenv
from fastapi import APIRouter, Depends, HTTPException, Request, status
from fastapi.security import HTTPBasic
from passlib.context import CryptContext
from pydantic import BaseModel, Field

load_dotenv()

# Password hashing configuration
pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)

# Dashboard credentials
DASHBOARD_PASSWORD_HASH = os.getenv("DASHBOARD_PASSWORD_HASH")

# Authentication router
router = APIRouter(prefix="/auth", tags=["Authentication"])


# --------------------------------------------------
# REQUEST SCHEMAS
# --------------------------------------------------

class LoginRequest(BaseModel):
    password: str = Field(min_length=1, max_length=72)


# --------------------------------------------------
# SESSION AUTHENTICATION
# --------------------------------------------------

def verify_dashboard_session(request: Request):
    if not request.session.get("authenticated"):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required."
        )

    return True


# --------------------------------------------------
# LOGIN
# --------------------------------------------------

@router.post("/login")
def dashboard_login(
    credentials: LoginRequest,
    request: Request
):
    if not DASHBOARD_PASSWORD_HASH:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Dashboard authentication is not configured."
        )

    try:
        password_valid = pwd_context.verify(
            credentials.password,
            DASHBOARD_PASSWORD_HASH
        )
    except (ValueError, TypeError):
        password_valid = False

    if not password_valid:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid dashboard password."
        )

    # Clear any previous session before creating a new one.
    request.session.clear()
    request.session["authenticated"] = True

    return {
        "authenticated": True,
        "message": "Login successful."
    }


# --------------------------------------------------
# LOGOUT
# --------------------------------------------------

@router.post("/logout")
def dashboard_logout(request: Request):
    request.session.clear()

    return {
        "authenticated": False,
        "message": "Logout successful."
    }


# --------------------------------------------------
# CHECK SESSION
# --------------------------------------------------

@router.get("/session")
def check_dashboard_session(
    authenticated: bool = Depends(verify_dashboard_session)
):
    return {
        "authenticated": authenticated
    }