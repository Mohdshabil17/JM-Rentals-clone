from datetime import date

from pydantic import BaseModel, ConfigDict


class ProjectBase(BaseModel):
    title: str
    client_name: str | None = None
    location: str | None = None
    sector: str | None = None
    summary: str | None = None
    cover_image_url: str | None = None
    start_date: date | None = None
    end_date: date | None = None
    is_featured: bool = False
    is_published: bool = True


class ProjectCreate(ProjectBase):
    pass


class ProjectUpdate(BaseModel):
    title: str | None = None
    client_name: str | None = None
    location: str | None = None
    sector: str | None = None
    summary: str | None = None
    cover_image_url: str | None = None
    start_date: date | None = None
    end_date: date | None = None
    is_featured: bool | None = None
    is_published: bool | None = None


class ProjectOut(ProjectBase):
    model_config = ConfigDict(from_attributes=True)
    id: int
    slug: str
