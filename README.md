# JM Rentals Clone — Full-Stack Equipment Rental & Logistics Platform

A production-ready starter built from a JM Rentals-style design reference.

## Stack
- **Frontend:** React 19 + Vite, React Router, Axios, Framer Motion, react-hook-form
- **Backend:** FastAPI, SQLAlchemy, PostgreSQL (SQLite fallback for local dev), JWT auth

## Structure

```
jm-rentals-clone/
├── frontend/     — React app (see frontend/README or package.json)
└── backend/      — FastAPI app (see backend/README.md)
```

## Quick Start

**Backend** (terminal 1):
```bash
cd backend
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
python -m app.database.init_db
uvicorn app.main:app --reload
```
API runs at http://localhost:8000 — interactive docs at http://localhost:8000/docs
Seeded admin login: `admin@jmrentals.com` / `ChangeMe123!` (change immediately)

**Frontend** (terminal 2):
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
App runs at http://localhost:5173

Visit `/admin/login` to sign in to the admin dashboard.

## What's included
- Full public site: Home (all sections from the design — hero, partnerships strip,
  about/sustainability split sections, tabbed "Why Choose Us", Vision 2030 strip, footer),
  About, Services (+ detail), Company Profile, Clients, Projects, Contact (working form).
- Full FastAPI backend: JWT auth with role-based access (superadmin/admin/editor),
  CRUD APIs for Services, Projects, Partners, Contact Messages, and a key-value
  Site Content CMS for editable homepage text — all tested and confirmed working.
- Admin dashboard: login, summary stats, CRUD screens for Services/Projects/Partners,
  homepage content editor, and contact submissions inbox.
- Verified: backend was smoke-tested end-to-end (auth, CRUD, contact form) and the
  frontend build was confirmed to compile cleanly before packaging.

## Notes / next steps
- Swap the placeholder Unsplash/dummyimage URLs in `frontend/src/utils/constants.js`
  for real photography and the actual partner/client logos.
- Image upload endpoint (`POST /api/v1/uploads/image`) is implemented but not yet
  wired into the admin forms' UI — currently you paste a logo/image URL directly.
- For production: switch `DATABASE_URL` to Postgres, add Alembic migrations, and
  move uploads to S3/object storage (see backend README).
- See the full architecture write-up (`jm-rentals-enterprise-blueprint.md`, shared
  earlier in this conversation) for deployment, security, and SEO guidance.
