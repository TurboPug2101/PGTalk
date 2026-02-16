from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from .. import models, schemas
from ..database import get_db
from . import events as events_router

router = APIRouter(tags=["pages"])


@router.get("/", summary="PGTalk home")
def home() -> dict:
    """
    Lightweight home endpoint.

    The React frontend renders the actual landing page; this endpoint is mainly
    for health checks or future server-side rendering.
    """
    return {
        "name": "PGTalk",
        "tagline": "Turning PG common areas into micro‑campuses.",
    }


@router.get("/for-startups", summary="For Startups marketing copy")
def for_startups() -> dict:
    """
    Returns structured copy for the 'For Startups' marketing page.
    """
    return {
        "headline": "Don’t burn money on Instagram ads.",
        "subheadline": "Pitch physically to 30–50 young professionals with disposable income.",
        "sections": [
            {
                "title": "Product Demos",
                "body": "Showcase your app during our breaks and watch real signups in real time.",
            },
            {
                "title": "Sponsor a Hackathon",
                "body": "Get devs to use your API in focused, three‑hour build sprints.",
            },
            {
                "title": "Live User Tests",
                "body": "Put your onboarding in front of 20 residents and hear honest feedback.",
            },
        ],
    }


@router.get(
    "/events/{event_id}",
    response_model=schemas.EventOut,
    summary="Event details",
)
def get_event_details(event_id: int, db: Session = Depends(get_db)) -> schemas.EventOut:
    """
    Fetch details for a single event.
    """
    event = db.query(models.Event).filter(models.Event.id == event_id).first()
    if event is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Event with id '{event_id}' not found.",
        )
    return schemas.EventOut.model_validate(event)


@router.get(
    "/resident-dashboard/{pg_code}",
    response_model=schemas.EventsByPGResponse,
    summary="Resident dashboard feed for a PG code",
)
def resident_dashboard(pg_code: str, db: Session = Depends(get_db)) -> schemas.EventsByPGResponse:
    """
    Alias around the /pg/{code}/events endpoint for resident dashboards.
    """
    return events_router.get_events_for_pg(pg_code, db)

