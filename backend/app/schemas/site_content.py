from pydantic import BaseModel, ConfigDict


class SiteContentBase(BaseModel):
    section: str
    key: str
    value: str | None = None


class SiteContentUpsert(SiteContentBase):
    pass


class SiteContentOut(SiteContentBase):
    model_config = ConfigDict(from_attributes=True)
    id: int
