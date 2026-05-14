from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import models, schemas, auth, database

router = APIRouter(prefix="/api/events", tags=["events"])

@router.get("/", response_model=List[schemas.EventResponse])
def get_events(skip: int = 0, limit: int = 100, db: Session = Depends(database.get_db)):
    events = db.query(models.Event).offset(skip).limit(limit).all()
    return events

@router.get("/{event_id}", response_model=schemas.EventResponse)
def get_event(event_id: int, db: Session = Depends(database.get_db)):
    event = db.query(models.Event).filter(models.Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    return event

@router.post("/", response_model=schemas.EventResponse)
def create_event(event: schemas.EventCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_admin_user)):
    new_event = models.Event(**event.dict())
    db.add(new_event)
    db.commit()
    db.refresh(new_event)
    return new_event

@router.post("/{event_id}/register", response_model=schemas.EventRegistrationResponse)
def register_for_event(event_id: int, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    event = db.query(models.Event).filter(models.Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    
    # Check if already registered
    existing_reg = db.query(models.EventRegistration).filter(
        models.EventRegistration.event_id == event_id,
        models.EventRegistration.user_id == current_user.id
    ).first()
    if existing_reg:
        raise HTTPException(status_code=400, detail="Already registered for this event")

    registration = models.EventRegistration(event_id=event_id, user_id=current_user.id)
    db.add(registration)
    db.commit()
    db.refresh(registration)
    return registration

@router.get("/user/registrations", response_model=List[schemas.EventRegistrationResponse])
def get_user_registrations(db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_user)):
    registrations = db.query(models.EventRegistration).filter(models.EventRegistration.user_id == current_user.id).all()
    return registrations

@router.get("/{event_id}/registrations", response_model=List[schemas.EventRegistrationResponse])
def get_event_registrations(event_id: int, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_admin_user)):
    registrations = db.query(models.EventRegistration).filter(models.EventRegistration.event_id == event_id).all()
    return registrations
