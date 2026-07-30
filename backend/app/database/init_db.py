"""Create all tables and seed a first superadmin user.

Run with: python -m app.database.init_db
"""
from app.database.base import Base
from app.database.session import engine, SessionLocal
from app.models import user, service, project, partner, contact_message, site_content  # noqa: F401
from app.models.user import User, UserRole
from app.core.security import hash_password


def init_db():
    Base.metadata.create_all(bind=engine)

    db = SessionLocal()
    try:
        existing = db.query(User).filter(User.email == "admin@jmrentals.com").first()
        if not existing:
            admin = User(
                full_name="Site Admin",
                email="admin@jmrentals.com",
                hashed_password=hash_password("ChangeMe123!"),
                role=UserRole.SUPERADMIN,
                is_active=True,
            )
            db.add(admin)
            db.commit()
            print("Seeded superadmin: admin@jmrentals.com / ChangeMe123!  (CHANGE THIS PASSWORD)")
        else:
            print("Superadmin already exists, skipping seed.")
    finally:
        db.close()


if __name__ == "__main__":
    init_db()
    print("Database initialized.")
