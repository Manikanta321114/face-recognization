import base64
import numpy as np
import cv2
import json
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from scipy.spatial.distance import cosine
from deepface import DeepFace
import models, schemas, auth, database

router = APIRouter(prefix="/api/face", tags=["face"])

# Helper function to convert base64 image to OpenCV format
def decode_base64_image(base64_string):
    if "," in base64_string:
        base64_string = base64_string.split(",")[1]
    
    img_data = base64.b64decode(base64_string)
    nparr = np.frombuffer(img_data, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    
    # Preprocess: Resize large images to improve Haar Cascade detection speed and accuracy
    if img is not None:
        height, width = img.shape[:2]
        max_dim = 800
        if width > max_dim or height > max_dim:
            scale = max_dim / max(width, height)
            img = cv2.resize(img, (int(width * scale), int(height * scale)))
            
    return img

@router.post("/register", response_model=schemas.FaceResponse)
def register_face(
    request: schemas.FaceRegisterRequest,
    db: Session = Depends(database.get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    existing_face = db.query(models.FaceData).filter(models.FaceData.user_id == current_user.id).first()
    if existing_face:
        raise HTTPException(status_code=400, detail="Face already registered for this user")

    try:
        img = decode_base64_image(request.image)
        if img is None:
            raise HTTPException(status_code=400, detail="Invalid image format")

        # Extract embedding
        # detector_backend="opencv" is fast and stable for CPU
        # align=True improves accuracy by aligning eyes
        try:
            embedding_objs = DeepFace.represent(
                img_path=img, 
                model_name="OpenFace", 
                enforce_detection=True, 
                align=True,
                detector_backend="opencv"
            )
        except ValueError as e:
            # ValueError means Face could not be detected
            raise HTTPException(status_code=400, detail="No face detected. Please ensure your face is clearly visible and well-lit.")
            
        if not embedding_objs or len(embedding_objs) == 0:
            raise HTTPException(status_code=400, detail="No face detected in the image.")
            
        if len(embedding_objs) > 1:
            raise HTTPException(status_code=400, detail="Multiple faces detected. Please ensure only one face is visible.")

        embedding = embedding_objs[0]["embedding"]
        
        # Save to database
        face_data = models.FaceData(
            user_id=current_user.id,
            embedding=json.dumps(embedding)
        )
        db.add(face_data)
        db.commit()
        
        return schemas.FaceResponse(success=True, message="Face registered successfully", user_id=current_user.id, name=current_user.name)
        
    except HTTPException:
        raise
    except Exception as e:
        # Avoid print(str(e)) which causes Windows cp1252 encoding crashes with DeepFace emojis
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/verify", response_model=schemas.FaceResponse)
def verify_face(
    request: schemas.FaceVerifyRequest,
    db: Session = Depends(database.get_db),
    current_admin: models.User = Depends(auth.get_current_admin_user)
):
    try:
        img = decode_base64_image(request.image)
        if img is None:
            return schemas.FaceResponse(success=False, message="Invalid image data")
        
        # Extract embedding from live feed
        try:
            embedding_objs = DeepFace.represent(
                img_path=img, 
                model_name="OpenFace", 
                enforce_detection=True, 
                align=True,
                detector_backend="opencv"
            )
        except ValueError:
            # Face could not be detected
            return schemas.FaceResponse(success=False, message="No face detected. Please center your face.")
            
        if not embedding_objs or len(embedding_objs) == 0:
            return schemas.FaceResponse(success=False, message="No face detected.")
            
        if len(embedding_objs) > 1:
            return schemas.FaceResponse(success=False, message="Multiple faces detected. Only one face allowed.")
            
        live_embedding = embedding_objs[0].get("embedding")
        if not live_embedding:
            return schemas.FaceResponse(success=False, message="Could not extract face features.")
            
        # Fetch all registered faces
        all_faces = db.query(models.FaceData).all()
        
        best_match = None
        best_distance = float('inf')
        
        # Tuned threshold for OpenFace cosine distance
        THRESHOLD = 0.10 
        
        for face in all_faces:
            stored_embedding = json.loads(face.embedding)
            distance = cosine(live_embedding, stored_embedding)
            
            if distance < best_distance:
                best_distance = distance
                best_match = face
                
        # Debugging logging (without crashing on Windows console)
        print(f"Face Scan - Best Match Distance: {best_distance:.4f} (Threshold: {THRESHOLD})")
                
        if best_match and best_distance <= THRESHOLD:
            user = best_match.user
            
            # Check registration
            registration = db.query(models.EventRegistration).filter(
                models.EventRegistration.user_id == user.id,
                models.EventRegistration.event_id == request.event_id
            ).first()
            
            if not registration:
                return schemas.FaceResponse(
                    success=False, 
                    message=f"Access Denied: {user.name} is not registered for this event.",
                    user_id=user.id,
                    name=user.name
                )
                
            # Check if already marked
            attendance = db.query(models.Attendance).filter(
                models.Attendance.user_id == user.id,
                models.Attendance.event_id == request.event_id
            ).first()
            
            if attendance:
                return schemas.FaceResponse(
                    success=False,
                    message=f"Duplicate Entry: {user.name} has already checked in.",
                    user_id=user.id,
                    name=user.name
                )
                
            # Mark attendance
            new_attendance = models.Attendance(
                user_id=user.id,
                event_id=request.event_id,
                method="face_recognition"
            )
            db.add(new_attendance)
            db.commit()
            
            return schemas.FaceResponse(
                success=True,
                message=f"Access Granted: Welcome {user.name}!",
                user_id=user.id,
                name=user.name
            )
            
        else:
            return schemas.FaceResponse(success=False, message="Access Denied: Unknown Face")

    except Exception as e:
        return schemas.FaceResponse(success=False, message=str(e))
