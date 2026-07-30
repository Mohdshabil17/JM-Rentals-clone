# JM Rentals — Backend (FastAPI)

## Setup

```bash
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env
# edit .env — for a quick start you can leave DATABASE_URL unset to use local SQLite

python -m app.database.init_db  # creates tables + seeds a superadmin
uvicorn app.main:app --reload   # http://localhost:8000
```

Interactive API docs: http://localhost:8000/docs

Seeded admin login (created by `init_db.py`):
- email: `admin@jmrentals.com`
- password: `ChangeMe123!`  ← change this immediately in production

## Switching to PostgreSQL

By default `DATABASE_URL` in `.env.example` points at Postgres. For local dev without
Postgres installed, SQLite is used automatically (see `app/core/config.py` default).
To use Postgres:

1. Create a database and user in Postgres.
2. Set `DATABASE_URL=postgresql://user:password@localhost:5432/jm_rentals_db` in `.env`.
3. Re-run `python -m app.database.init_db`.

For schema migrations beyond the initial `create_all`, add Alembic:
```bash
pip install alembic
alembic init alembic
# configure alembic/env.py to import app.database.base.Base and app.core.config.settings
```
