from __future__ import annotations

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from .. import schemas, models
from ..database import get_db

router = APIRouter(prefix="/startups", tags=["startups"])


@router.options("/leads")
async def options_startup_leads():
    """Handle CORS preflight requests"""
    return {"allowed": True}


@router.post("/leads", response_model=schemas.StartupLeadOut)
def create_startup_lead(
    payload: schemas.StartupLeadCreate,
    db: Session = Depends(get_db),
) -> schemas.StartupLeadOut:
    lead = models.StartupLead(
        company_name=payload.company_name,
        founder_name=payload.founder_name,
        contact_email=payload.contact_email,
        phone=payload.phone,
        industry=payload.industry,
        target_audience=payload.target_audience,
        intent=payload.intent,
        additional_info=payload.additional_info,
    )
    db.add(lead)
    db.commit()
    db.refresh(lead)
    return schemas.StartupLeadOut.model_validate(lead)

