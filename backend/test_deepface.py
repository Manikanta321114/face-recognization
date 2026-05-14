import cv2
import base64
import numpy as np
from deepface import DeepFace

with open(r'C:\Users\HP\.gemini\antigravity\brain\f8df128d-8184-48cc-9558-ed221240d75a\dummy_face_1778777416060.png', 'rb') as f:
    b64 = base64.b64encode(f.read()).decode('utf-8')

if "," in b64:
    b64 = b64.split(",")[1]

img_data = base64.b64decode(b64)
nparr = np.frombuffer(img_data, np.uint8)
img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

print("Running deepface...")
try:
    embedding_objs = DeepFace.represent(img_path=img, model_name="Facenet", enforce_detection=False)
    print("Success!", len(embedding_objs))
except Exception as e:
    print("Error:", repr(e))
