from fastapi import APIRouter

from app.api.v1.endpoints import auth, contact, content, partners, projects, services, uploads, users

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(users.router, prefix="/users", tags=["users"])
api_router.include_router(services.router, prefix="/services", tags=["services"])
api_router.include_router(projects.router, prefix="/projects", tags=["projects"])
api_router.include_router(partners.router, prefix="/partners", tags=["partners"])
api_router.include_router(contact.router, prefix="/contact", tags=["contact"])
api_router.include_router(content.router, prefix="/content", tags=["content"])
api_router.include_router(uploads.router, prefix="/uploads", tags=["uploads"])
