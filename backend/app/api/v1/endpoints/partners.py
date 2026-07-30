from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import require_role
from app.database.session import get_db
from app.models.partner import PartnerCategory
from app.schemas.partner import PartnerCreate, PartnerOut, PartnerUpdate
from app.services.partner_service import (
    create_partner,
    delete_partner,
    get_partner,
    list_partners,
    update_partner,
)

router = APIRouter()


@router.get("/", response_model=list[PartnerOut])
def read_partners(category: PartnerCategory | None = None, db: Session = Depends(get_db)):
    return list_partners(db, category=category, active_only=True)


@router.post("/", response_model=PartnerOut, status_code=201)
def create(payload: PartnerCreate, db: Session = Depends(get_db), _=Depends(require_role("admin", "superadmin"))):
    return create_partner(db, payload)


@router.put("/{id}", response_model=PartnerOut)
def update(id: int, payload: PartnerUpdate, db: Session = Depends(get_db), _=Depends(require_role("admin", "superadmin"))):
    partner = update_partner(db, id, payload)
    if not partner:
        raise HTTPException(404, "Partner not found")
    return partner


@router.delete("/{id}", status_code=204)
def delete(id: int, db: Session = Depends(get_db), _=Depends(require_role("admin", "superadmin"))):
    if not get_partner(db, id):
        raise HTTPException(404, "Partner not found")
    delete_partner(db, id)
