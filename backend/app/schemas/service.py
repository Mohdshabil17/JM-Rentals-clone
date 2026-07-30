from pydantic import BaseModel, ConfigDict


class ServiceBase(BaseModel):
    title: str
    short_description: str | None = None
    description: str | None = None
    icon_url: str | None = None
    cover_image_url: str | None = None
    is_published: bool = True
    display_order: int = 0


class ServiceCreate(ServiceBase):
    pass


class ServiceUpdate(BaseModel):
    title: str | None = None
    short_description: str | None = None
    description: str | None = None
    icon_url: str | None = None
    cover_image_url: str | None = None
    is_published: bool | None = None
    display_order: int | None = None


class ServiceOut(ServiceBase):
    model_config = ConfigDict(from_attributes=True)
    id: int
    slug: str
