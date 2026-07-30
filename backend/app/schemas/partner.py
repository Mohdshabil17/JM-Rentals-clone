from pydantic import BaseModel, ConfigDict

from app.models.partner import PartnerCategory


class PartnerBase(BaseModel):
    name: str
    logo_url: str
    website_url: str | None = None
    category: PartnerCategory = PartnerCategory.PARTNERSHIP
    display_order: int = 0
    is_active: bool = True


class PartnerCreate(PartnerBase):
    pass


class PartnerUpdate(BaseModel):
    name: str | None = None
    logo_url: str | None = None
    website_url: str | None = None
    category: PartnerCategory | None = None
    display_order: int | None = None
    is_active: bool | None = None


class PartnerOut(PartnerBase):
    model_config = ConfigDict(from_attributes=True)
    id: int
