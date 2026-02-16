# Database Schema Documentation

## Overview
The PGTalk application uses SQLAlchemy ORM with SQLite (development) or PostgreSQL (production) for data persistence.

## Tables

### pg_locations
Stores PG (paying guest) residence locations.

```
id (Primary Key)
name (String) - Name of the PG location
code (String, Unique) - Code identifier (e.g., "HSR-502")
address (String, Optional) - Physical address
```

**Example Mock Data:**
- Code: HSR-502
- Name: Stanza HSR
- Address: HSR Layout, Bengaluru

---

### events
Stores events happening at PG locations.

```
id (Primary Key)
title (String) - Event title
description (Text) - Full description
date (DateTime) - Event date/time
category (Enum: Tech, Fun, Finance) - Event category
pg_id (Foreign Key) - Reference to pg_locations.id
```

**Mock Events Generated on Startup:**
- Swiggy Traffic Spikes: New Year's Eve Deep Dive
- Weekend Build: Chrome Extension in 3 Hours
- Retro LAN Party: Counter‑Strike 1.6 Night
- My First ₹1k Online: Personal Finance for Young Pros

---

### speakers
Stores speaker applications and information.

```
id (Primary Key)
name (String) - Speaker name
tier (Enum: Practice, Market, Headliner) - Speaker tier
linkedin (String, Optional) - LinkedIn URL
status (Enum: Pending, Approved) - Application status
```

**Data Flow:**
- Frontend: ApplicationFormModal → Backend: /speakers (POST)
- Data persists with status = "Pending" by default
- Can be updated to "Approved" by admin

---

### startup_leads
Stores startup partnership inquiries.

```
id (Primary Key)
company_name (String) - Startup company name
contact_email (EmailStr) - Contact email address
intent (Enum: Demo, Sponsor) - Partnership intent type
```

**Data Flow:**
- Frontend: LeadCaptureForm → Backend: /startups/leads (POST)
- Email validation enforced
- Intent mapped from form options (Demo/Sponsor)

---

### users
Stores user accounts (for future authentication).

```
id (Primary Key)
email (EmailStr, Unique) - User email
hashed_password (String) - Password hash
role (Enum: Owner, Audience, Speaker) - User role
pg_code (String, Optional) - Associated PG location code
```

**Note:** Currently unused in active features, prepared for future auth integration.

---

## Data Relationships

```
pg_locations (1) ──── (many) events
                           ↓
                    [Event displayed in frontend]

speakers (∞) ──── [Speaker applications from host-a-session]
                   │
                   └─ Created via ApplicationFormModal

startup_leads (∞) ──── [Partnership inquiries from for-startups]
                        │
                        └─ Created via LeadCaptureForm
```

---

## Data Persistence

### Automatic Seeding
When the backend starts, it automatically:
1. Creates all tables if they don't exist
2. Seeds mock data (if database is empty):
   - 1 PG location (HSR-502)
   - 4 sample events

### User-Generated Data
- Speaker applications persist immediately upon submission
- Startup leads persist immediately upon submission
- No admin approval needed for persistence (status workflows can be added later)

---

## Current Status: ✅ All Connections Active

| Component | Source | Destination | Status |
|-----------|--------|-------------|--------|
| FeaturedEvents | `/pg/{code}/events` | Display events from DB | ✅ Live |
| LeadCaptureForm | `/startups/leads` (POST) | Save to DB | ✅ Live |
| ApplicationFormModal | `/speakers` (POST) | Save to DB | ✅ Live |
| Database | SQLite | Persistent storage | ✅ Active |

---

## Environment Configuration

### Development
- Database: `backend/pgtalk.db` (SQLite)
- Migrations: Manual via `Base.metadata.create_all()`

### Production
- Database: PostgreSQL (configure via `DATABASE_URL` env var)
- Example: `postgresql://user:password@localhost/pgtalk`

---

## Database Queries (Direct Access)

### View events for a location
```sql
SELECT e.* FROM events e
JOIN pg_locations p ON e.pg_id = p.id
WHERE p.code = 'HSR-502'
ORDER BY e.date ASC;
```

### View speaker applications
```sql
SELECT * FROM speakers
ORDER BY id DESC;
```

### View startup leads
```sql
SELECT * FROM startup_leads
ORDER BY id DESC;
```

### Count by status
```sql
SELECT status, COUNT(*) FROM speakers GROUP BY status;
```

---

## Future Enhancements

1. **RSVP Table**
   - Track user RSVPs to events
   - User → Event many-to-many relationship

2. **Event Analytics**
   - Track attendance, engagement
   - Add timestamps (created_at, updated_at)

3. **Speaker Performance**
   - Link speakers to events
   - Track ratings and feedback

4. **Database Migrations**
   - Implement Alembic for schema versioning
   - Track schema changes over time
