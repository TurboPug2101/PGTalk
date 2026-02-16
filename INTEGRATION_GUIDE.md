# PGTalk Frontend-Backend Integration Guide

## Summary of Changes

The frontend and backend are now fully connected with proper API integration:

### Frontend Changes:
1. **Created API Client** (`frontend/src/utils/api.js`):
   - Centralized API calls for Events, Speakers, and Startups
   - Configurable API base URL via environment variable `VITE_API_URL`

2. **Connected Components to Backend**:
   - `FeaturedEvents`: Fetches events from `/pg/{code}/events` endpoint
   - `LeadCaptureForm`: Submits startup leads to `/startups/leads` endpoint
   - `ApplicationFormModal`: Submits speaker applications to `/speakers` endpoint

3. **Environment Setup**:
   - Created `frontend/.env.local` with API URL configuration

### Backend Features:
- SQLAlchemy ORM models for data persistence
- SQLite database (configurable via `DATABASE_URL`)
- CORS enabled for frontend communication
- Mock data seeding on startup
- Proper error handling and validation

## Setup Instructions

### Backend Setup

1. **Install dependencies**:
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

2. **Configure environment** (optional):
   Create a `backend/.env` file:
   ```
   DATABASE_URL=sqlite:///./pgtalk.db
   BACKEND_CORS_ORIGINS=http://localhost:4028,http://localhost:5173
   ```

3. **Run the backend server**:
   ```bash
   cd backend
   python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```
   
   The backend will automatically:
   - Create database tables
   - Seed mock event data for PG location "HSR-502"
   - Be available at `http://localhost:8000`

### Frontend Setup

1. **Install dependencies**:
   ```bash
   cd frontend
   npm install
   ```

2. **Environment configuration**:
   - `frontend/.env.local` is already set up with `VITE_API_URL=http://localhost:8000`
   - For production, update the URL as needed

3. **Run the frontend dev server**:
   ```bash
   cd frontend
   npm run dev
   ```
   
   The frontend will be available at `http://localhost:4028`

## API Endpoints

### Events
- `GET /pg/{code}/events` - Get events for a specific PG location
  - Example: `GET /pg/HSR-502/events`
  - Returns: PG location info + list of events

### Speakers
- `POST /speakers` - Create a new speaker application
  - Body: `{ name, tier, linkedin? }`
  - Returns: Created speaker with ID

### Startups
- `POST /startups/leads` - Create a new startup lead
  - Body: `{ company_name, contact_email, intent }`
  - Returns: Created lead with ID

## Database

The application uses SQLite for data persistence. Database file location:
- **Development**: `backend/pgtalk.db`

### Supported Enums:
- **EventCategory**: Tech, Fun, Finance
- **SpeakerTier**: Practice, Market, Headliner
- **SpeakerStatus**: Pending, Approved
- **StartupIntent**: Demo, Sponsor
- **UserRole**: Owner, Audience, Speaker

## Form Data Flow

### LeadCaptureForm
- Captures: Company name, email, intent (Demo or Sponsor)
- Stores in: `startup_leads` table
- Status: ✅ Persists to database

### ApplicationFormModal
- Captures: Speaker name, tier, LinkedIn profile
- Stores in: `speakers` table (status: Pending)
- Status: ✅ Persists to database

### FeaturedEvents
- Fetches from: `/pg/HSR-502/events` endpoint
- Data persists: Events already seeded in database
- Status: ✅ Displays backend data

## Troubleshooting

### Frontend can't connect to backend:
- Ensure backend is running on `http://localhost:8000`
- Check `frontend/.env.local` has correct `VITE_API_URL`
- Check browser console for CORS errors

### Database not persisting data:
- Verify backend started successfully (should see seeded events)
- Check `backend/pgtalk.db` exists
- Review backend logs for errors

### Mock data not showing:
- Backend creates mock data on startup
- Check endpoint: `http://localhost:8000/pg/HSR-502/events`
- If empty, restart backend to trigger seed function

## Next Steps (Optional Enhancements)

1. **Add Authentication**:
   - Implement login/registration using `/auth` endpoints
   - Add JWT token handling to API client

2. **Add RSVP Feature**:
   - Create RSVP model linking users to events
   - Add endpoints for RSVP management

3. **Add Pagination**:
   - Implement limit/offset in event fetching
   - Update API client with query parameters

4. **Add Resident Dashboard**:
   - Fetch user's past and upcoming events
   - Show personalized recommendations

5. **Database Migrations**:
   - Set up Alembic for schema versioning
   - Create proper migration workflows
