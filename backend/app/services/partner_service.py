from sqlalchemy.orm import Session

from app.models.partner import Partner, PartnerCategory
from app.schemas.partner import PartnerCreate, PartnerUpdate


def list_partners(db: Session, category: PartnerCategory | None = None, active_only: bool = False):
    q = db.query(Partner).order_by(Partner.display_order.asc())
    if category:
        q = q.filter(Partner.category == category)
    if active_only:
        q = q.filter(Partner.is_active == True)  # noqa: E712
    return q.all()


def get_partner(db: Session, partner_id: int):
    return db.query(Partner).filter(Partner.id == partner_id).first()


def create_partner(db: Session, payload: PartnerCreate) -> Partner:
    partner = Partner(**payload.model_dump())
    db.add(partner)
    db.commit()
    db.refresh(partner)
    return partner


def update_partner(db: Session, partner_id: int, payload: PartnerUpdate) -> Partner | None:
    partner = get_partner(db, partner_id)
    if not partner:
        return None
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(partner, field, value)
    db.commit()
    db.refresh(partner)
    return partner


def delete_partner(db: Session, partner_id: int) -> bool:
    partner = get_partner(db, partner_id)
    if not partner:
        return False
    db.delete(partner)
    db.commit()
    return True
