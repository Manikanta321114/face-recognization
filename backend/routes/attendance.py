from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import models, schemas, auth, database

router = APIRouter(prefix="/api/attendance", tags=["attendance"])

@router.post("/", response_model=schemas.AttendanceResponse)
def mark_attendance(attendance: schemas.AttendanceCreate, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_admin_user)):
    # Verify user exists
    user = db.query(models.User).filter(models.User.id == attendance.user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Verify event exists
    event = db.query(models.Event).filter(models.Event.id == attendance.event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    
    # Verify registration
    registration = db.query(models.EventRegistration).filter(
        models.EventRegistration.user_id == attendance.user_id,
        models.EventRegistration.event_id == attendance.event_id
    ).first()
    if not registration:
        raise HTTPException(status_code=400, detail="User is not registered for this event")

    # Check if already marked
    existing_attendance = db.query(models.Attendance).filter(
        models.Attendance.user_id == attendance.user_id,
        models.Attendance.event_id == attendance.event_id
    ).first()
    if existing_attendance:
        raise HTTPException(status_code=400, detail="Attendance already marked")

    new_attendance = models.Attendance(
        user_id=attendance.user_id, 
        event_id=attendance.event_id,
        method=attendance.method
    )
    db.add(new_attendance)
    db.commit()
    db.refresh(new_attendance)
    return new_attendance

@router.get("/{event_id}", response_model=List[schemas.AttendanceResponse])
def get_event_attendance(event_id: int, db: Session = Depends(database.get_db), current_user: models.User = Depends(auth.get_current_admin_user)):
    attendance_records = db.query(models.Attendance).filter(models.Attendance.event_id == event_id).all()
    return attendance_records
