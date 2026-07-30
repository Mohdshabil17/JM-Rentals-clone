import enum

from sqlalchemy import Boolean, Column, DateTime, Enum, Integer, String
from sqlalchemy.sql import func

from app.database.base import Base


class PartnerCategory(str, enum.Enum):
    PARTNERSHIP = "partnership"
    VISION_2030 = "vision_2030"
    CLIENT = "client"


class Partner(Base):
    __tablename__ = "partners"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(150), nullable=False)
    logo_url = Column(String(255), nullable=False)
    website_url = Column(String(255), nullable=True)
    category = Column(Enum(PartnerCategory), default=PartnerCategory.PARTNERSHIP)
    display_order = Column(Integer, default=0)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
