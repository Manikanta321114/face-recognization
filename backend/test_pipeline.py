import requests
import base64
import time

IMG_PATH = r'C:\Users\HP\.gemini\antigravity\brain\f8df128d-8184-48cc-9558-ed221240d75a\dummy_face_1778777416060.png'

with open(IMG_PATH, 'rb') as f:
    b64 = base64.b64encode(f.read()).decode('utf-8')

print("Logging in user...")
login_res = requests.post('http://127.0.0.1:8000/api/users/login', data={'username': 'user@event.com', 'password': 'user123'})
token = login_res.json()['access_token']

print("Registering face...")
res = requests.post('http://127.0.0.1:8000/api/face/register', json={'image': b64}, headers={'Authorization': f'Bearer {token}'})
print("Register Status:", res.status_code)
print("Register Response:", res.json())

print("\nLogging in admin...")
admin_res = requests.post('http://127.0.0.1:8000/api/users/login', data={'username': 'admin@event.com', 'password': 'admin123'})
admin_token = admin_res.json()['access_token']

print("Verifying same face...")
verify_res = requests.post('http://127.0.0.1:8000/api/face/verify', json={'event_id': 1, 'image': b64}, headers={'Authorization': f'Bearer {admin_token}'})
print("Verify Status:", verify_res.status_code)
print("Verify Response:", verify_res.json())

# Generate a blank image (no face) to test rejection
import numpy as np
import cv2
blank = np.zeros((480, 640, 3), dtype=np.uint8)
_, buffer = cv2.imencode('.png', blank)
b64_blank = base64.b64encode(buffer).decode('utf-8')

print("\nVerifying no face...")
verify_blank = requests.post('http://127.0.0.1:8000/api/face/verify', json={'event_id': 1, 'image': b64_blank}, headers={'Authorization': f'Bearer {admin_token}'})
print("Verify Blank Status:", verify_blank.status_code)
print("Verify Blank Response:", verify_blank.json())

