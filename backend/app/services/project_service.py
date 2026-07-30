from sqlalchemy.orm import Session

from app.models.project import Project
from app.schemas.project import ProjectCreate, ProjectUpdate
from app.utils.slugify import slugify


def list_projects(db: Session, published_only: bool = False, sector: str | None = None, featured: bool | None = None):
    q = db.query(Project).order_by(Project.created_at.desc())
    if published_only:
        q = q.filter(Project.is_published == True)  # noqa: E712
    if sector:
        q = q.filter(Project.sector == sector)
    if featured is not None:
        q = q.filter(Project.is_featured == featured)
    return q.all()


def get_project_by_slug(db: Session, slug: str):
    return db.query(Project).filter(Project.slug == slug).first()


def get_project(db: Session, project_id: int):
    return db.query(Project).filter(Project.id == project_id).first()


def create_project(db: Session, payload: ProjectCreate) -> Project:
    base_slug = slugify(payload.title)
    slug = base_slug
    counter = 1
    while db.query(Project).filter(Project.slug == slug).first():
        counter += 1
        slug = f"{base_slug}-{counter}"

    project = Project(**payload.model_dump(), slug=slug)
    db.add(project)
    db.commit()
    db.refresh(project)
    return project


def update_project(db: Session, project_id: int, payload: ProjectUpdate) -> Project | None:
    project = get_project(db, project_id)
    if not project:
        return None
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(project, field, value)
    db.commit()
    db.refresh(project)
    return project


def delete_project(db: Session, project_id: int) -> bool:
    project = get_project(db, project_id)
    if not project:
        return False
    db.delete(project)
    db.commit()
    return True
