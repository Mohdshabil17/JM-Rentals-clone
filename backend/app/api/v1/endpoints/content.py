from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import require_role
from app.database.session import get_db
from app.schemas.site_content import SiteContentOut, SiteContentUpsert
from app.services.content_service import get_content, upsert_content

router = APIRouter()


@router.get("/", response_model=list[SiteContentOut])
def read_content(section: str | None = None, db: Session = Depends(get_db)):
    return get_content(db, section=section)


@router.put("/", response_model=SiteContentOut)
def upsert(payload: SiteContentUpsert, db: Session = Depends(get_db), _=Depends(require_role("admin", "superadmin"))):
    return upsert_content(db, payload)
