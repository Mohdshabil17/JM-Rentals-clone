from datetime import datetime

from pydantic import BaseModel, ConfigDict, EmailStr


class ContactMessageCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str | None = None
    company: str | None = None
    subject: str | None = None
    message: str
    is_quote_request: bool = False


class ContactMessageOut(ContactMessageCreate):
    model_config = ConfigDict(from_attributes=True)
    id: int
    is_read: bool
    created_at: datetime
