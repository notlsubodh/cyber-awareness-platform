from typing import Literal

from pydantic import BaseModel, ConfigDict


class ThreatPublic(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    slug: str
    name: str
    category: str
    difficulty: str
    status: Literal["published", "overview"]
    minutes: int | None
    summary: str
