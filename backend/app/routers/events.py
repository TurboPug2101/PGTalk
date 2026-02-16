from __future__ import annotations

from datetime import datetime, timedelta
from typing import List

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from .. import schemas, models
from ..database import get_db

router = APIRouter(prefix="/pg", tags=["events"])


@router.get("/{code}/events", response_model=schemas.EventsByPGResponse)
def get_events_for_pg(code: str, db: Session = Depends(get_db)) -> schemas.EventsByPGResponse:
    pg = (
        db.query(models.PGLocation)
        .filter(models.PGLocation.code == code)
        .first()
    )
    if pg is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"PG with code '{code}' not found.",
        )

    events: List[models.Event] = (
        db.query(models.Event)
        .filter(models.Event.pg_id == pg.id)
        .order_by(models.Event.date.asc())
        .all()
    )

    return schemas.EventsByPGResponse(
        pg=schemas.PGLocationOut.model_validate(pg),
        events=[schemas.EventOut.model_validate(e) for e in events],
    )


def seed_mock_data(db: Session) -> None:
    """Seed a demo PG and a few events if the database is empty."""
    existing_pg = db.query(models.PGLocation).filter(models.PGLocation.code == "HSR-502").first()
    if existing_pg:
        return

    pg = models.PGLocation(
        name="Stanza HSR",
        code="HSR-502",
        address="HSR Layout, Bengaluru",
    )
    db.add(pg)
    db.flush()

    now = datetime.utcnow()

    events = [
        models.Event(
            title="Swiggy Traffic Spikes: New Year's Eve Deep Dive",
            description=(
                "Senior Systems Engineer from Swiggy breaks down how they prepared for and "
                "handled New Year's Eve order traffic without dropping a single packet."
            ),
            date=now + timedelta(days=1),
            category=models.EventCategory.TECH,
            pg_id=pg.id,
        ),
        models.Event(
            title="Weekend Build: Chrome Extension in 3 Hours (Mini Hackathon)",
            description=(
                "Ship a tiny but mighty Chrome extension with fellow residents. "
                "Pizza, soft drinks, and prizes for the most creative build."
            ),
            date=now + timedelta(days=2),
            category=models.EventCategory.TECH,
            pg_id=pg.id,
        ),
        models.Event(
            title="Retro LAN Party: Counter‑Strike 1.6 Night",
            description=(
                "Relive the café days. Bring your laptop, squad up in the common room, "
                "and frag through the night."
            ),
            date=now + timedelta(days=3),
            category=models.EventCategory.FUN,
            pg_id=pg.id,
        ),
        models.Event(
            title="My First ₹1k Online: Personal Finance for Young Pros",
            description=(
                "A friendly, no‑jargon session on saving, investing, and avoiding common "
                "scams in your first few years of work."
            ),
            date=now + timedelta(days=4),
            category=models.EventCategory.FINANCE,
            pg_id=pg.id,
        ),
    ]

    db.add_all(events)
    db.commit()

