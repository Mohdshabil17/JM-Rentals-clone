from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import require_role
from app.database.session import get_db
from app.schemas.service import ServiceCreate, ServiceOut, ServiceUpdate
from app.services.service_service import (
    create_service,
    delete_service,
    get_service,
    get_service_by_slug,
    list_services,
    update_service,
)

router = APIRouter()


@router.get("/", response_model=list[ServiceOut])
def read_services(published_only: bool = True, db: Session = Depends(get_db)):
    return list_services(db, published_only=published_only)


@router.get("/{slug}", response_model=ServiceOut)
def read_service(slug: str, db: Session = Depends(get_db)):
    service = get_service_by_slug(db, slug)
    if not service:
        raise HTTPException(404, "Service not found")
    return service


@router.post("/", response_model=ServiceOut, status_code=201)
def create(payload: ServiceCreate, db: Session = Depends(get_db), _=Depends(require_role("admin", "superadmin"))):
    return create_service(db, payload)


@router.put("/{id}", response_model=ServiceOut)
def update(id: int, payload: ServiceUpdate, db: Session = Depends(get_db), _=Depends(require_role("admin", "superadmin"))):
    service = update_service(db, id, payload)
    if not service:
        raise HTTPException(404, "Service not found")
    return service


@router.delete("/{id}", status_code=204)
def delete(id: int, db: Session = Depends(get_db), _=Depends(require_role("admin", "superadmin"))):
    if not get_service(db, id):
        raise HTTPException(404, "Service not found")
    delete_service(db, id)
