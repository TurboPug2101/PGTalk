from __future__ import annotations

import logging
import os
from typing import Any, Dict

from dotenv import load_dotenv
from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from starlette import status
from starlette.exceptions import HTTPException as StarletteHTTPException

from .database import Base, engine, SessionLocal
from . import auth as auth_router
from .routers import events as events_router
from .routers import speakers as speakers_router
from .routers import startups as startups_router
from .routers import pages as pages_router
from .routers.events import seed_mock_data

load_dotenv()
logger = logging.getLogger("pgtalk")


def create_app() -> FastAPI:
    app = FastAPI(
        title="PGTalk API",
        description="Backend for PGTalk / The Lobby – hyper-local community events for PG residents.",
        version="0.1.0",
    )

    configure_cors(app)
    configure_routes(app)
    configure_exception_handlers(app)
    configure_startup_events(app)

    return app


def configure_cors(app: FastAPI) -> None:
    raw_origins = os.getenv("BACKEND_CORS_ORIGINS", "http://localhost:4028,http://localhost:5173")
    origins = [o.strip() for o in raw_origins.split(",") if o.strip()]

    app.add_middleware(
        CORSMiddleware,
        allow_origins=origins,
        allow_credentials=True,
        allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allow_headers=["*"],
    )


def configure_routes(app: FastAPI) -> None:
    app.include_router(pages_router.router)
    app.include_router(auth_router.router)
    app.include_router(events_router.router)
    app.include_router(speakers_router.router)
    app.include_router(startups_router.router)


def configure_exception_handlers(app: FastAPI) -> None:
    @app.exception_handler(StarletteHTTPException)
    async def http_exception_handler(request: Request, exc: StarletteHTTPException) -> JSONResponse:
        payload: Dict[str, Any] = {
            "error": {
                "type": "http_error",
                "message": exc.detail,
                "status_code": exc.status_code,
            }
        }
        return JSONResponse(status_code=exc.status_code, content=payload)

    @app.exception_handler(RequestValidationError)
    async def validation_exception_handler(request: Request, exc: RequestValidationError) -> JSONResponse:
        payload: Dict[str, Any] = {
            "error": {
                "type": "validation_error",
                "message": "Request validation failed.",
                "details": exc.errors(),
            }
        }
        return JSONResponse(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, content=payload)

    @app.exception_handler(Exception)
    async def unhandled_exception_handler(request: Request, exc: Exception) -> JSONResponse:
        logger.exception("Unhandled server error: %s", exc)
        payload: Dict[str, Any] = {
            "error": {
                "type": "server_error",
                "message": "An unexpected error occurred. Please try again later.",
            }
        }
        return JSONResponse(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, content=payload)


def configure_startup_events(app: FastAPI) -> None:
    @app.on_event("startup")
    def on_startup() -> None:
        # Ensure tables exist
        Base.metadata.create_all(bind=engine)

        # Seed demo data for the resident dashboard
        db = SessionLocal()
        try:
            seed_mock_data(db)
        finally:
            db.close()


app = create_app()

