from sqlalchemy.orm import Session

from app.models.site_content import SiteContent
from app.schemas.site_content import SiteContentUpsert


def get_content(db: Session, section: str | None = None):
    q = db.query(SiteContent)
    if section:
        q = q.filter(SiteContent.section == section)
    return q.all()


def upsert_content(db: Session, payload: SiteContentUpsert) -> SiteContent:
    existing = (
        db.query(SiteContent)
        .filter(SiteContent.section == payload.section, SiteContent.key == payload.key)
        .first()
    )
    if existing:
        existing.value = payload.value
        db.commit()
        db.refresh(existing)
        return existing

    block = SiteContent(**payload.model_dump())
    db.add(block)
    db.commit()
    db.refresh(block)
    return block
