import os
import uuid

from fastapi import HTTPException, UploadFile
from PIL import Image

from app.core.config import settings

ALLOWED_TYPES = {"image/jpeg", "image/png", "image/webp"}


def save_upload(file: UploadFile) -> str:
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(400, "Unsupported file type. Use JPEG, PNG, or WEBP.")

    contents = file.file.read()
    size_mb = len(contents) / (1024 * 1024)
    if size_mb > settings.MAX_UPLOAD_MB:
        raise HTTPException(400, f"File too large. Max {settings.MAX_UPLOAD_MB}MB.")

    os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
    ext = file.filename.split(".")[-1].lower()
    filename = f"{uuid.uuid4().hex}.{ext}"
    filepath = os.path.join(settings.UPLOAD_DIR, filename)

    # Re-encode via Pillow: strips EXIF/embedded scripts, validates it's a real image
    file.file.seek(0)
    try:
        image = Image.open(file.file)
        image.verify()
        file.file.seek(0)
        image = Image.open(file.file)
        image.convert("RGB" if ext in ("jpg", "jpeg") else image.mode).save(filepath)
    except Exception:
        raise HTTPException(400, "Invalid or corrupted image file.")

    return f"/{settings.UPLOAD_DIR}/{filename}"
