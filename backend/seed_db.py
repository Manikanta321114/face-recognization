from database import SessionLocal, engine, Base
import models
from auth import get_password_hash
from datetime import datetime

# Make sure tables are created
Base.metadata.create_all(bind=engine)

db = SessionLocal()

# Check if admin exists
admin = db.query(models.User).filter(models.User.email == "admin@event.com").first()
if not admin:
    admin = models.User(
        name="Admin",
        email="admin@event.com",
        hashed_password=get_password_hash("admin123"),
        is_admin=True
    )
    db.add(admin)

# Check if user exists
user = db.query(models.User).filter(models.User.email == "user@event.com").first()
if not user:
    user = models.User(
        name="Test User",
        email="user@event.com",
        hashed_password=get_password_hash("user123"),
        is_admin=False
    )
    db.add(user)

db.commit()

# Add event
event = db.query(models.Event).filter(models.Event.title == "Tech Startup Meetup 2026").first()
if not event:
    event = models.Event(
        title="Tech Startup Meetup 2026",
        description="Networking and pitches for modern startups.",
        date=datetime.strptime("2026-06-15 18:00:00", "%Y-%m-%d %H:%M:%S"),
        location="San Francisco Innovation Hub"
    )
    db.add(event)

db.commit()

print("Database seeded successfully!")
db.close()
