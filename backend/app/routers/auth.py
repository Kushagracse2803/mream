from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import AdminUser
from ..schemas import LoginIn, TokenOut
from ..security import create_access_token, hash_password, verify_password
from .enquiries import limiter

router = APIRouter(prefix="/api/auth", tags=["auth"])

# Used to keep response time similar whether or not the username exists.
_DUMMY_HASH = hash_password("not-a-real-password")


@router.post("/login", response_model=TokenOut)
@limiter.limit("10/minute")
def login(request: Request, data: LoginIn, db: Session = Depends(get_db)):
    user = db.query(AdminUser).filter(AdminUser.username == data.username).first()
    ok = verify_password(data.password, user.password_hash if user else _DUMMY_HASH)
    if not user or not ok:
        raise HTTPException(401, "Incorrect username or password")
    return TokenOut(access_token=create_access_token(user.username))
