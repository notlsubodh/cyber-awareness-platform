from fastapi import APIRouter

from app.api.endpoints import health, threats

router = APIRouter()
router.include_router(health.router)
router.include_router(threats.router)
