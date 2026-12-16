# AI-Based Smart Event Entry & Facial Recognition Attendance System

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React"/>
  <img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI"/>
  <img src="https://img.shields.io/badge/DeepFace-OpenFace-8B5CF6?style=for-the-badge" alt="DeepFace"/>
  <img src="https://img.shields.io/badge/OpenCV-5C3EE8?style=for-the-badge&logo=opencv&logoColor=white" alt="OpenCV"/>
  <img src="https://img.shields.io/badge/SQLAlchemy-D71F00?style=for-the-badge&logo=sqlalchemy&logoColor=white" alt="SQLAlchemy"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS"/>
</p>

<p align="center">
  <strong>Full-stack event entry and attendance verification platform combining webcam facial embedding registration, real-time DeepFace matching, event management, and role-based JWT authentication.</strong>
</p>

---

## ✨ Key Implemented Features

* **Facial Embedding Registration (`POST /api/face/register`):** Captures a user's face via `react-webcam`, detects & aligns faces using OpenCV (`detector_backend="opencv"`), extracts `OpenFace` embeddings via DeepFace, rejects missing or multi-face captures, and stores JSON-serialized embeddings in `FaceData`.
* **Live Webcam Face Verification (`POST /api/face/verify`):** Admin scanner (`FaceScanner.jsx`) extracts live facial embeddings and matches them against registered user embeddings via cosine distance (`scipy.spatial.distance.cosine`) to verify entry and log attendance.
* **Role-Based JWT Auth:** Separate Admin and User dashboards protected by `python-jose` JWT tokens and `passlib[bcrypt]` password hashing.
* **Event & Attendance Management:** Admin CRUD event creation (`/api/events`), user event registration, and manual + facial attendance records (`/api/attendance`).
* **Flexible Database Support:** Uses `DATABASE_URL` environment variable supporting both MySQL (`pymysql` + `database/schema.sql`) and SQLite local fallback (`sqlite:///./smart_event.db`).

---

## 🛠️ Tech Stack

* **Frontend (`frontend/`):** React 18, Vite, Tailwind CSS, Lucide React, React Router DOM v6, Axios, `react-webcam`
* **Backend (`backend/`):** FastAPI, Uvicorn, SQLAlchemy, Pydantic, `python-jose[cryptography]`, `passlib[bcrypt]`
* **Computer Vision / AI:** `deepface` (`OpenFace` model), `opencv-python-headless`, `tf-keras`, `scipy`, `numpy`
* **Database:** MySQL (`database/schema.sql`) or SQLite

---

## 💻 Local Setup & Installation

### 1. Clone the repository
```bash
git clone https://github.com/Manikanta321114/face-recognization.git
cd face-recognization
```

### 2. Database Setup (Optional MySQL — or use SQLite default)
- To use MySQL, run `database/schema.sql` in MySQL Workbench / CLI to initialize `smart_event_db`.
- Set `DATABASE_URL` and a strong `SECRET_KEY` inside `backend/.env` (never commit production secrets).

### 3. Backend Setup (FastAPI)
```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate | macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env   # Configure DATABASE_URL and strong SECRET_KEY
uvicorn main:app --reload --port 8000
```

### 4. Frontend Setup (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

---

## 📁 Project Structure

```text
face-recognization/
├── backend/
│   ├── main.py              # FastAPI app & CORS router registration
│   ├── auth.py              # JWT & bcrypt authentication helpers
│   ├── database.py          # SQLAlchemy MySQL / SQLite connection
│   ├── models.py            # User, Event, EventRegistration, Attendance, FaceData
│   └── routes/              # users, events, attendance, face (DeepFace)
├── database/
│   └── schema.sql           # MySQL schema & seed structure
└── frontend/
    └── src/pages/           # Landing, Login, Register, User/Admin Dashboards, FaceRegistration, FaceScanner
```
