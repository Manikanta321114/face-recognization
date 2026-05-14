# AI-Based Smart Event Entry Management System

A modern, full-stack event management platform built with React, FastAPI, and MySQL. This project provides a clean base for managing user registrations and event attendances, specifically structured to be extended with an AI Facial Recognition attendance system in the future.

## Tech Stack
- **Frontend:** React.js, Vite, Tailwind CSS, Lucide React
- **Backend:** FastAPI, SQLAlchemy, PyJWT, Passlib (Python)
- **Database:** MySQL

## Features
- 🔐 Secure JWT Authentication (Login/Signup)
- 👤 Role-based Access (Admin vs. Regular Users)
- 📅 Event Management (CRUD operations for Admins)
- 🎫 Event Registration (For Users)
- ✔️ Manual Attendance Tracking (Prepared for AI hook)
- 🎨 Modern Dark-Mode UI (Glassmorphism, Responsive)

---

## Prerequisites
- Node.js (v18+)
- Python (v3.9+)
- MySQL Server running locally

---

## 1. Database Setup (MySQL)

1. Open your MySQL client (e.g., MySQL Workbench, phpMyAdmin, or CLI).
2. Execute the provided `database/schema.sql` script to create the database (`smart_event_db`), tables, and insert dummy data.
3. The dummy data includes:
   - **Admin User:** `admin@event.com` / `admin123`
   - **Regular User:** `user@event.com` / `user123`

---

## 2. Backend Setup (FastAPI)

1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows use: venv\Scripts\activate
   ```
3. Install the dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Check the `.env` file and ensure `DATABASE_URL` matches your local MySQL credentials:
   ```env
   DATABASE_URL=mysql+pymysql://root:root@localhost:3306/smart_event_db
   ```
5. Start the backend server:
   ```bash
   uvicorn main:app --reload
   ```
   *The API will be running at `http://127.0.0.1:8000`*

---

## 3. Frontend Setup (React + Vite)

1. Open a new terminal window and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *The app will be running at `http://localhost:5173`*

---

## AI Face Recognition
The system now includes complete AI Face Recognition running locally using `DeepFace`.
- **Face Registration**: Users can register their faces via their webcam. The system extracts a facial embedding using `Facenet` and stores it locally.
- **Kiosk Scanner**: Admins can launch an AI Kiosk for any event. The kiosk scans incoming faces via webcam, compares the live embedding with registered embeddings using Cosine Similarity, and automatically grants access and marks attendance if the user is registered for the event.

## Troubleshooting
- If you face a `ValueError: password cannot be longer than 72 bytes`, it means `bcrypt` is too new. Run `pip install "bcrypt<4.0.0"`.
- DeepFace might download the `Facenet` weights (around ~90MB) on the very first scan. Subsequent scans will be much faster.
