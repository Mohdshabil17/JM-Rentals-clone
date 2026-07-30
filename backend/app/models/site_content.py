from sqlalchemy import Column, DateTime, Integer, String, Text
from sqlalchemy.sql import func

from app.database.base import Base


class SiteContent(Base):
    """Key-value CMS block, e.g. section='hero', key='heading', value='Powering Projects...'."""

    __tablename__ = "site_content"

    id = Column(Integer, primary_key=True, index=True)
    section = Column(String(80), index=True, nullable=False)
    key = Column(String(80), nullable=False)
    value = Column(Text, nullable=True)
    updated_at = Column(DateTime(timezone=True), onupdate=func.now(), server_default=func.now())
