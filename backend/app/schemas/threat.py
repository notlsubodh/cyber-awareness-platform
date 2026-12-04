from pydantic import BaseModel, ConfigDict


class ThreatPublic(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    slug: str
    name: str
    category: str
    difficulty: str
    minutes: int
    summary: str
