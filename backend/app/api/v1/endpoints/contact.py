from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import require_role
from app.database.session import get_db
from app.schemas.contact_message import ContactMessageCreate, ContactMessageOut
from app.services.contact_service import (
    create_message,
    delete_message,
    get_message,
    list_messages,
    mark_read,
)

router = APIRouter()


@router.post("/", response_model=ContactMessageOut, status_code=201)
def submit(payload: ContactMessageCreate, db: Session = Depends(get_db)):
    return create_message(db, payload)


@router.get("/", response_model=list[ContactMessageOut])
def read_messages(
    unread_only: bool = False,
    skip: int = 0,
    limit: int = 50,
    db: Session = Depends(get_db),
    _=Depends(require_role("admin", "superadmin")),
):
    return list_messages(db, unread_only=unread_only, skip=skip, limit=limit)


@router.patch("/{id}/read", response_model=ContactMessageOut)
def read_one(id: int, db: Session = Depends(get_db), _=Depends(require_role("admin", "superadmin"))):
    message = mark_read(db, id)
    if not message:
        raise HTTPException(404, "Message not found")
    return message


@router.delete("/{id}", status_code=204)
def delete(id: int, db: Session = Depends(get_db), _=Depends(require_role("admin", "superadmin"))):
    if not get_message(db, id):
        raise HTTPException(404, "Message not found")
    delete_message(db, id)
