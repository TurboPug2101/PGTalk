from __future__ import annotations

from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, EmailStr, Field

from .models import EventCategory, SpeakerTier, SpeakerStatus, StartupIntent, UserRole


class PGLocationBase(BaseModel):
    name: str
    code: str
    address: Optional[str] = None


class PGLocationCreate(PGLocationBase):
    pass


class PGLocationOut(PGLocationBase):
    id: int

    class Config:
        from_attributes = True


class EventBase(BaseModel):
    title: str
    description: str
    date: datetime
    category: EventCategory


class EventCreate(EventBase):
    pg_id: int


class EventOut(EventBase):
    id: int
    pg_id: int

    class Config:
        from_attributes = True


class SpeakerBase(BaseModel):
    name: str
    email: str
    phone: str
    tier: SpeakerTier
    linkedin: Optional[str] = None
    experience: str
    topic_title: str
    topic_description: str
    target_audience: Optional[str] = None
    session_format: str
    availability: Optional[str] = None
    previous_speaking: Optional[str] = None
    company_name: Optional[str] = None
    product_service: Optional[str] = None
    agreed_terms: bool


class SpeakerCreate(SpeakerBase):
    pass


class SpeakerOut(SpeakerBase):
    id: int
    status: SpeakerStatus

    class Config:
        from_attributes = True


class StartupLeadBase(BaseModel):
    company_name: str
    founder_name: str
    contact_email: EmailStr
    phone: str
    industry: str
    target_audience: Optional[str] = None
    intent: StartupIntent
    additional_info: Optional[str] = None


class StartupLeadCreate(StartupLeadBase):
    pass


class StartupLeadOut(StartupLeadBase):
    id: int

    class Config:
        from_attributes = True


class EventsByPGResponse(BaseModel):
    pg: PGLocationOut
    events: List[EventOut] = Field(default_factory=list)


class UserBase(BaseModel):
    email: EmailStr
    role: UserRole = UserRole.AUDIENCE
    pg_code: Optional[str] = None


class UserCreate(UserBase):
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserOut(UserBase):
    id: int

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut

