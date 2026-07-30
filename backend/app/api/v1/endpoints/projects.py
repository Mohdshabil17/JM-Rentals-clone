from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import require_role
from app.database.session import get_db
from app.schemas.project import ProjectCreate, ProjectOut, ProjectUpdate
from app.services.project_service import (
    create_project,
    delete_project,
    get_project,
    get_project_by_slug,
    list_projects,
    update_project,
)

router = APIRouter()


@router.get("/", response_model=list[ProjectOut])
def read_projects(
    published_only: bool = True,
    sector: str | None = None,
    featured: bool | None = None,
    db: Session = Depends(get_db),
):
    return list_projects(db, published_only=published_only, sector=sector, featured=featured)


@router.get("/{slug}", response_model=ProjectOut)
def read_project(slug: str, db: Session = Depends(get_db)):
    project = get_project_by_slug(db, slug)
    if not project:
        raise HTTPException(404, "Project not found")
    return project


@router.post("/", response_model=ProjectOut, status_code=201)
def create(payload: ProjectCreate, db: Session = Depends(get_db), _=Depends(require_role("admin", "superadmin"))):
    return create_project(db, payload)


@router.put("/{id}", response_model=ProjectOut)
def update(id: int, payload: ProjectUpdate, db: Session = Depends(get_db), _=Depends(require_role("admin", "superadmin"))):
    project = update_project(db, id, payload)
    if not project:
        raise HTTPException(404, "Project not found")
    return project


@router.delete("/{id}", status_code=204)
def delete(id: int, db: Session = Depends(get_db), _=Depends(require_role("admin", "superadmin"))):
    if not get_project(db, id):
        raise HTTPException(404, "Project not found")
    delete_project(db, id)
