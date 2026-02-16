from __future__ import annotations

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from .. import schemas, models
from ..database import get_db

router = APIRouter(prefix="/speakers", tags=["speakers"])


@router.options("")
async def options_speaker():
    """Handle CORS preflight requests"""
    return {"allowed": True}


@router.post("", response_model=schemas.SpeakerOut)
def create_speaker(
    payload: schemas.SpeakerCreate,
    db: Session = Depends(get_db),
) -> schemas.SpeakerOut:
    speaker = models.Speaker(
        name=payload.name,
        email=payload.email,
        phone=payload.phone,
        tier=payload.tier,
        linkedin=payload.linkedin,
        experience=payload.experience,
        topic_title=payload.topic_title,
        topic_description=payload.topic_description,
        target_audience=payload.target_audience,
        session_format=payload.session_format,
        availability=payload.availability,
        previous_speaking=payload.previous_speaking,
        company_name=payload.company_name,
        product_service=payload.product_service,
        agreed_terms=payload.agreed_terms,
        status=models.SpeakerStatus.PENDING,
    )
    db.add(speaker)
    db.commit()
    db.refresh(speaker)
    return schemas.SpeakerOut.model_validate(speaker)

