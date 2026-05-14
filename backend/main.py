from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
from routes import users, events, attendance, face

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Smart Event Entry Management API")

# Configure CORS for frontend access
origins = [
    "http://localhost:5173", # Default Vite port
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(users.router)
app.include_router(events.router)
app.include_router(attendance.router)
app.include_router(face.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to Smart Event Entry Management API"}
