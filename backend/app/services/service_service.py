from sqlalchemy.orm import Session

from app.models.service import Service
from app.schemas.service import ServiceCreate, ServiceUpdate
from app.utils.slugify import slugify


def list_services(db: Session, published_only: bool = False):
    q = db.query(Service).order_by(Service.display_order.asc())
    if published_only:
        q = q.filter(Service.is_published == True)  # noqa: E712
    return q.all()


def get_service_by_slug(db: Session, slug: str):
    return db.query(Service).filter(Service.slug == slug).first()


def get_service(db: Session, service_id: int):
    return db.query(Service).filter(Service.id == service_id).first()


def create_service(db: Session, payload: ServiceCreate) -> Service:
    base_slug = slugify(payload.title)
    slug = base_slug
    counter = 1
    while db.query(Service).filter(Service.slug == slug).first():
        counter += 1
        slug = f"{base_slug}-{counter}"

    service = Service(**payload.model_dump(), slug=slug)
    db.add(service)
    db.commit()
    db.refresh(service)
    return service


def update_service(db: Session, service_id: int, payload: ServiceUpdate) -> Service | None:
    service = get_service(db, service_id)
    if not service:
        return None
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(service, field, value)
    db.commit()
    db.refresh(service)
    return service


def delete_service(db: Session, service_id: int) -> bool:
    service = get_service(db, service_id)
    if not service:
        return False
    db.delete(service)
    db.commit()
    return True
