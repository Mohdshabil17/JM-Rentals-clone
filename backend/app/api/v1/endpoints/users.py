from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import require_role
from app.database.session import get_db
from app.schemas.user import UserCreate, UserOut
from app.services.user_service import create_user, get_user_by_email, list_users

router = APIRouter()


@router.get("/", response_model=list[UserOut])
def read_users(db: Session = Depends(get_db), _=Depends(require_role("superadmin"))):
    return list_users(db)


@router.post("/", response_model=UserOut, status_code=201)
def create(payload: UserCreate, db: Session = Depends(get_db), _=Depends(require_role("superadmin"))):
    if get_user_by_email(db, payload.email):
        raise HTTPException(400, "A user with this email already exists")
    return create_user(db, payload)
