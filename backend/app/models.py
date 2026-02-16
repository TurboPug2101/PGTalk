from __future__ import annotations

import enum
from typing import Optional

from sqlalchemy import Enum, ForeignKey, Integer, String, Text, DateTime
from sqlalchemy.orm import relationship, Mapped, mapped_column

from .database import Base


class UserRole(str, enum.Enum):
    OWNER = "owner"
    AUDIENCE = "audience"
    SPEAKER = "speaker"


class EventCategory(str, enum.Enum):
    TECH = "Tech"
    FUN = "Fun"
    FINANCE = "Finance"


class SpeakerTier(str, enum.Enum):
    PRACTICE = "Practice"
    MARKET = "Market"
    HEADLINER = "Headliner"


class SpeakerStatus(str, enum.Enum):
    PENDING = "Pending"
    APPROVED = "Approved"


class StartupIntent(str, enum.Enum):
    DEMO = "Demo"
    SPONSOR = "Sponsor"


class PGLocation(Base):
    __tablename__ = "pg_locations"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    code: Mapped[str] = mapped_column(String(50), unique=True, index=True, nullable=False)
    address: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)

    events: Mapped[list["Event"]] = relationship("Event", back_populates="pg_location")


class Event(Base):
    __tablename__ = "events"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    date: Mapped[DateTime] = mapped_column(DateTime, nullable=False)
    category: Mapped[EventCategory] = mapped_column(Enum(EventCategory), nullable=False)
    pg_id: Mapped[int] = mapped_column(Integer, ForeignKey("pg_locations.id"), nullable=False)

    pg_location: Mapped["PGLocation"] = relationship("PGLocation", back_populates="events")


class Speaker(Base):
    __tablename__ = "speakers"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(255), nullable=False)
    email: Mapped[str] = mapped_column(String(255), nullable=False)
    phone: Mapped[str] = mapped_column(String(20), nullable=False)
    linkedin: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    tier: Mapped[SpeakerTier] = mapped_column(Enum(SpeakerTier), nullable=False)
    experience: Mapped[str] = mapped_column(String(50), nullable=False)
    topic_title: Mapped[str] = mapped_column(String(255), nullable=False)
    topic_description: Mapped[str] = mapped_column(String(2000), nullable=False)
    target_audience: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    session_format: Mapped[str] = mapped_column(String(50), nullable=False)
    availability: Mapped[Optional[str]] = mapped_column(String(500), nullable=True)
    previous_speaking: Mapped[Optional[str]] = mapped_column(String(1000), nullable=True)
    company_name: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    product_service: Mapped[Optional[str]] = mapped_column(String(500), nullable=True)
    agreed_terms: Mapped[bool] = mapped_column(nullable=False, default=False)
    status: Mapped[SpeakerStatus] = mapped_column(Enum(SpeakerStatus), default=SpeakerStatus.PENDING, nullable=False)


class StartupLead(Base):
    __tablename__ = "startup_leads"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    company_name: Mapped[str] = mapped_column(String(255), nullable=False)
    founder_name: Mapped[str] = mapped_column(String(255), nullable=False)
    contact_email: Mapped[str] = mapped_column(String(255), nullable=False)
    phone: Mapped[str] = mapped_column(String(20), nullable=False)
    industry: Mapped[str] = mapped_column(String(100), nullable=False)
    target_audience: Mapped[Optional[str]] = mapped_column(String(500), nullable=True)
    intent: Mapped[StartupIntent] = mapped_column(Enum(StartupIntent), nullable=False)
    additional_info: Mapped[Optional[str]] = mapped_column(String(2000), nullable=True)


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True, nullable=False)
    hashed_password: Mapped[str] = mapped_column(String(255), nullable=False)
    role: Mapped[UserRole] = mapped_column(Enum(UserRole), nullable=False, default=UserRole.AUDIENCE)
    pg_code: Mapped[Optional[str]] = mapped_column(String(50), nullable=True)


