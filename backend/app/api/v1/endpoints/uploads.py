from fastapi import APIRouter, Depends, UploadFile

from app.api.deps import require_role
from app.services.upload_service import save_upload

router = APIRouter()


@router.post("/image")
def upload_image(file: UploadFile, _=Depends(require_role("admin", "superadmin"))):
    url = save_upload(file)
    return {"url": url}
