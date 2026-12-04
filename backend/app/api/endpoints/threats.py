from fastapi import APIRouter, HTTPException, Query

from app.schemas.threat import ThreatPublic
from app.services.threat_catalog import get_threat, list_threats

router = APIRouter(prefix="/threats", tags=["threats"])


@router.get("", response_model=list[ThreatPublic])
def threats(category: str | None = None, q: str | None = Query(default=None, max_length=100)) -> list[ThreatPublic]:
    return list_threats(category=category, q=q)


@router.get("/{slug}", response_model=ThreatPublic)
def threat(slug: str) -> ThreatPublic:
    result = get_threat(slug)
    if result is None:
        raise HTTPException(status_code=404, detail={"code": "threat_not_found", "message": "Threat topic not found."})
    return result
