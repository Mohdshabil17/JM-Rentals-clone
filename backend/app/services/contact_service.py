from sqlalchemy.orm import Session

from app.models.contact_message import ContactMessage
from app.schemas.contact_message import ContactMessageCreate


def create_message(db: Session, payload: ContactMessageCreate) -> ContactMessage:
    message = ContactMessage(**payload.model_dump())
    db.add(message)
    db.commit()
    db.refresh(message)
    return message


def list_messages(db: Session, unread_only: bool = False, skip: int = 0, limit: int = 50):
    q = db.query(ContactMessage).order_by(ContactMessage.created_at.desc())
    if unread_only:
        q = q.filter(ContactMessage.is_read == False)  # noqa: E712
    return q.offset(skip).limit(limit).all()


def get_message(db: Session, message_id: int):
    return db.query(ContactMessage).filter(ContactMessage.id == message_id).first()


def mark_read(db: Session, message_id: int) -> ContactMessage | None:
    message = get_message(db, message_id)
    if not message:
        return None
    message.is_read = True
    db.commit()
    db.refresh(message)
    return message


def delete_message(db: Session, message_id: int) -> bool:
    message = get_message(db, message_id)
    if not message:
        return False
    db.delete(message)
    db.commit()
    return True
