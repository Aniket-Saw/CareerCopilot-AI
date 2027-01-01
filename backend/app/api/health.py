from fastapi import APIRouter
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError

from app.db.session import engine

router = APIRouter(tags=["health"])


@router.get("/health")
def health_check():
    database_status = "connected"

    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
    except SQLAlchemyError:
        database_status = "disconnected"

    overall_status = "ok" if database_status == "connected" else "degraded"

    return {
        "status": overall_status,
        "service": "careerpilot-api",
        "database": database_status,
    }
