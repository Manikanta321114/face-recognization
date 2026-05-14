from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime

# ====================
# User Schemas
# ====================
class UserBase(BaseModel):
    name: str
    email: EmailStr

class UserCreate(UserBase):
    password: str
    is_admin: bool = False

class UserResponse(UserBase):
    id: int
    is_admin: bool
    created_at: datetime

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

# ====================
# Event Schemas
# ====================
class EventBase(BaseModel):
    title: str
    description: Optional[str] = None
    date: datetime
    location: str

class EventCreate(EventBase):
    pass

class EventResponse(EventBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

# ====================
# Registration Schemas
# ====================
class EventRegistrationResponse(BaseModel):
    id: int
    user_id: int
    event_id: int
    registered_at: datetime

    class Config:
        from_attributes = True

# ====================
# Attendance Schemas
# ====================
class AttendanceBase(BaseModel):
    user_id: int
    event_id: int

class AttendanceCreate(AttendanceBase):
    method: str = "manual"

class AttendanceResponse(AttendanceBase):
    id: int
    marked_at: datetime
    method: str

    class Config:
        from_attributes = True

# ====================
# Face Data Schemas
# ====================
class FaceRegisterRequest(BaseModel):
    image: str # Base64 encoded string

class FaceVerifyRequest(BaseModel):
    event_id: int
    image: str # Base64 encoded string

class FaceResponse(BaseModel):
    success: bool
    message: str
    user_id: Optional[int] = None
    name: Optional[str] = None
