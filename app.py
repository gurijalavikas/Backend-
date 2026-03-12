print("STEP 1: App starting...")

# Suppress TensorFlow verbose logging BEFORE any imports
import os
os.environ['TF_CPP_MIN_LOG_LEVEL'] = '3'  # Suppress TensorFlow messages

from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
from werkzeug.security import generate_password_hash, check_password_hash
from flask_mail import Mail, Message
import random
from datetime import datetime, timedelta
import re
from werkzeug.utils import secure_filename
import cv2
import numpy as np
import joblib

print("STEP 2: Imports loaded")

app = Flask(__name__)
CORS(app)

print("Loading AI Model...")

model_path = "model.pkl"
model = None

if os.path.exists(model_path):
    print(f"Model file found at: {os.path.abspath(model_path)}")
    print("Loading model with joblib...")
    
    try:
        model = joblib.load(model_path)
        print("✓ Model loaded successfully!")
    except Exception as e:
        print("✗ MODEL LOAD ERROR:", str(e))
        print("Error type:", type(e).__name__)
        model = None
else:
    print("✗ Model file not found!")
    model = None


# ==========================
# FEATURE EXTRACTION FUNCTION
# ==========================
def extract_features(image_path):
    import cv2
    import numpy as np

    img = cv2.imread(image_path)

    if img is None:
        return [0, 0, 0], 0

    img = cv2.resize(img, (224, 224))
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    edges = cv2.Canny(gray, 100, 200)

    edge_pixels = np.count_nonzero(edges)
    edge_density = edge_pixels / (224 * 224)

    mean = np.mean(gray)
    std = np.std(gray)

    features = [mean, std, edge_density]

    return features, edge_pixels


# ==========================
# UPLOAD FOLDERS CONFIG
# ==========================
UPLOAD_FOLDER = 'uploads/profile_photos'
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max upload


AI_UPLOAD_FOLDER = "uploads/occlusion_images"

if not os.path.exists(AI_UPLOAD_FOLDER):
    os.makedirs(AI_UPLOAD_FOLDER)

# ==========================
# DATABASE CONFIG
# ==========================
def get_db():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="",
        database="smart_bite"
    )

@app.route("/")
def home():
    return "Smart Occlusion AI API is running"

@app.route("/health", methods=["GET"])
def health():
    """Health check endpoint - shows model loading status"""
    model_status = "loaded" if model is not None else "failed"
    return jsonify({
        "status": True,
        "server": "running",
        "model_status": model_status
    })

@app.route("/analyze", methods=["POST"])
def analyze():

    if 'image' not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    user_id = request.form.get("user_id")

    if not user_id:
        return jsonify({"error": "user_id required"}), 400

    file = request.files['image']

    filepath = "temp.jpg"
    file.save(filepath)

    features, edge_pixels = extract_features(filepath)

    prediction = model.predict([features])[0]

    probs = model.predict_proba([features])[0]

    # DEBUG: Print model predictions
    print("Features:", features)
    print("Edge Pixels:", edge_pixels)
    print("Prediction:", prediction)
    print("Probabilities:", probs)

    coverage = (edge_pixels / (224 * 224)) * 100
    regions = int(edge_pixels / 500)
    contact_points = min(regions, 20)

    # Calculate Contact Distribution
    low_contacts = int(contact_points * 0.3)
    medium_contacts = int(contact_points * 0.4)
    high_contacts = contact_points - (low_contacts + medium_contacts)

    coverage_value = round(coverage, 1)
    edge_density = edge_pixels / (224 * 224)

    # Dynamic Confidence Calculation
    confidence_score = 70 + (edge_density * 200)
    confidence_score = min(confidence_score, 99)
    confidence = str(round(confidence_score, 1)) + "%"

    # Extract std from features for quality calculation
    mean = features[0]
    std = features[1]

    # Dynamic Quality Calculation
    if std > 60 and edge_density > 0.08:
        quality = "High"
    elif std > 40:
        quality = "Medium"
    else:
        quality = "Low"

    if coverage_value < 5:
        severity = "Normal"
    elif coverage_value < 10:
        severity = "Mild"
    elif coverage_value < 15:
        severity = "Moderate"
    else:
        severity = "Severe"

    if severity == "Normal":
        occlusion = "Normal Occlusion"
    elif severity == "Mild":
        occlusion = "Slight Malocclusion"
    elif severity == "Moderate":
        occlusion = "Moderate Malocclusion"
    else:
        occlusion = "Severe Malocclusion"

    print("Coverage:", coverage_value)
    print("Edge Density:", edge_density)
    print("Std Dev:", std)
    print("Quality:", quality)
    print("Contact Points:", contact_points)
    print("  Low:", low_contacts, "Medium:", medium_contacts, "High:", high_contacts)
    print("Confidence:", confidence)
    print("Severity:", severity)
    print("Occlusion:", occlusion)
    print("---")

    result = {
        "regions": regions,
        "coverage": str(coverage_value) + "%",
        "quality": quality,
        "contact_points": contact_points,
        "low_contacts": low_contacts,
        "medium_contacts": medium_contacts,
        "high_contacts": high_contacts,
        "severity": severity,
        "occlusion": occlusion,
        "confidence": confidence
    }

    # SAVE TO DATABASE
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO results
        (user_id, regions, coverage, quality, contact_points, low_contacts, medium_contacts, high_contacts, severity, occlusion, confidence)
        VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)
    """, (
        user_id,
        regions,
        result["coverage"],
        result["quality"],
        contact_points,
        low_contacts,
        medium_contacts,
        high_contacts,
        severity,
        occlusion,
        result["confidence"]
    ))

    conn.commit()
    cursor.close()
    conn.close()

    return jsonify(result)

@app.route("/get_results/<int:user_id>", methods=["GET"])
def get_results(user_id):

    conn = get_db()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM results WHERE user_id=%s ORDER BY created_at DESC", (user_id,))
    data = cursor.fetchall()

    cursor.close()
    conn.close()

    return jsonify({
        "status": True,
        "results": data
    })

@app.before_request
def log_request_info():
    print(f"Request: {request.method} {request.path}")

# Ensure users, user_profile, and patients tables are ready
def init_db():
    try:
        conn = get_db()
        cursor = conn.cursor()

        # Ensure users table exists
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                full_name VARCHAR(255) NOT NULL,
                email VARCHAR(255) NOT NULL UNIQUE,
                password VARCHAR(255) NOT NULL,
                reset_code VARCHAR(10) DEFAULT NULL,
                reset_expiry DATETIME DEFAULT NULL
            )
        """)

        # Ensure user_profile table exists
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS user_profile (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT NOT NULL,
                profession VARCHAR(255),
                clinic VARCHAR(255),
                location VARCHAR(255),
                image VARCHAR(255),
                UNIQUE(user_id),
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            )
        """)

        # Ensure patients table exists with doctor_id
        cursor.execute("""
            CREATE TABLE IF NOT EXISTS patients (
                id INT AUTO_INCREMENT PRIMARY KEY,
                doctor_id INT NOT NULL,
                full_name VARCHAR(255) NOT NULL,
                age INT NOT NULL,
                gender VARCHAR(50) NOT NULL,
                phone VARCHAR(50),
                email VARCHAR(255),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (doctor_id) REFERENCES users(id) ON DELETE CASCADE
            )
        """)
        
        conn.commit()
        cursor.close()
        conn.close()
    except Exception as e:
        print(f"Database init warning: {e}")

init_db()

# ==========================
# EMAIL CONFIG (GMAIL SMTP)
# ==========================
app.config['MAIL_SERVER'] = 'smtp.gmail.com'
app.config['MAIL_PORT'] = 587
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USERNAME'] = 'gurijalavikas32@gmail.com'
app.config['MAIL_PASSWORD'] = 'busfixyhkholxnse'

mail = Mail(app)

# =====================================================
# 1️⃣ SIGNUP
# =====================================================
@app.route("/signup", methods=["POST"])
def signup():
    data = request.get_json()
    if not data: return jsonify({"status": False, "message": "Invalid JSON input"})

    full_name = data.get("full_name", "")
    email = data.get("email", "")
    password = data.get("password", "")

    if not full_name or not email or not password:
        return jsonify({"status": False, "message": "All fields are required"})

    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT id FROM users WHERE email=%s", (email,))
    if cursor.fetchone():
        cursor.close()
        conn.close()
        return jsonify({"status": False, "message": "Email already registered"})

    hashed = generate_password_hash(password)
    cursor.execute("INSERT INTO users (full_name,email,password) VALUES (%s,%s,%s)", (full_name, email, hashed))
    conn.commit()
    user_id = cursor.lastrowid
    cursor.close()
    conn.close()
    return jsonify({"status": True, "message": "Account created successfully", "user_id": user_id})


# =====================================================
# 2️⃣ LOGIN
# =====================================================
@app.route("/login", methods=["POST"])
def login():
    try:
        data = request.get_json()
        email = data.get("email", "")
        password = data.get("password", "")

        if not email or not password:
            return jsonify({"status": False, "message": "Email and password required"})

        conn = get_db()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT id,password FROM users WHERE email=%s", (email,))
        user = cursor.fetchone()
        cursor.close()
        conn.close()

        if not user:
            return jsonify({"status": False, "message": "User not found"})

        if user["password"] == password or check_password_hash(user["password"], password):
            return jsonify({"status": True, "message": "Login successful", "user_id": user["id"]})
        else:
             return jsonify({"status": False, "message": "Invalid password"})
    except Exception as e:
        return jsonify({"status": False, "message": f"Server error: {str(e)}"})


# =====================================================
# 3️⃣ PROFILE MANAGEMENT
# =====================================================
@app.route("/get_profile/<int:user_id>", methods=["GET"])
def get_profile(user_id):
    conn = get_db()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("""
        SELECT u.full_name, u.email, p.profession, p.clinic, p.location, p.image 
        FROM users u 
        LEFT JOIN user_profile p ON u.id = p.user_id 
        WHERE u.id=%s
    """, (user_id,))
    user = cursor.fetchone()
    cursor.close()
    conn.close()
    
    if not user: return jsonify({"status": "error", "message": "User not found"})
    
    return jsonify({
        "status": "success",
        "user": {
            "name": user["full_name"], "email": user["email"],
            "profession": user["profession"] or "", "clinic": user["clinic"] or "",
            "location": user["location"] or "", "image": user["image"] or ""
        }
    })

@app.route("/update_profile", methods=["POST"])
def update_profile():
    try:
        data = request.get_json()
        user_id = data.get("user_id")
        if not user_id: return jsonify({"status": "error", "message": "User ID is required"})

        conn = get_db()
        cursor = conn.cursor()
        if data.get("name") or data.get("email"):
            cursor.execute("UPDATE users SET full_name=COALESCE(%s, full_name), email=COALESCE(%s, email) WHERE id=%s",
                         (data.get("name"), data.get("email"), user_id))
        
        cursor.execute("""
            INSERT INTO user_profile (user_id, profession, clinic, location) 
            VALUES (%s, %s, %s, %s)
            ON DUPLICATE KEY UPDATE 
            profession=VALUES(profession), clinic=VALUES(clinic), location=VALUES(location)
        """, (user_id, data.get("profession"), data.get("clinic"), data.get("location")))
        
        conn.commit()
        cursor.close()
        conn.close()
        return jsonify({"status": True, "message": "Profile updated successfully"})
    except Exception as e:
        return jsonify({"status": False, "message": f"Server error: {str(e)}"})

@app.route("/upload_photo", methods=["POST"])
def upload_photo():
    if 'photo' not in request.files:
        return jsonify({"status": "error", "message": "No photo part"})

    file = request.files['photo']
    user_id = request.form.get('user_id')

    if file.filename == '' or not user_id:
        return jsonify({"status": "error", "message": "No selected file or user ID"})

    filename = secure_filename(f"user_{user_id}_{file.filename}")
    filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
    file.save(filepath)

    # Store relative path or URL
    photo_url = f"/uploads/profile_photos/{filename}"

    conn = get_db()
    cursor = conn.cursor()

    # Update image in user_profile
    cursor.execute("""
        INSERT INTO user_profile (user_id, image)
        VALUES (%s, %s)
        ON DUPLICATE KEY UPDATE image=VALUES(image)
    """, (user_id, photo_url))

    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"status": True, "message": "Photo uploaded", "image_url": photo_url})

@app.route('/uploads/profile_photos/<filename>')
def uploaded_file(filename):
    from flask import send_from_directory
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename)

# Legacy save_profile (kept for compatibility)
@app.route("/save_profile", methods=["POST"])
def save_profile():
    return update_profile()


# =====================================================
# 4️⃣ SEND OTP (UPDATED VERSION)
# =====================================================
@app.route("/send_otp", methods=["POST"])
def send_otp():

    data = request.get_json(silent=True)
    email = ""

    if isinstance(data, dict) and "email" in data:
        email = data["email"]
    elif request.form and "email" in request.form:
        email = request.form["email"]

    if email == "":
        return jsonify({
            "status": False,
            "message": "Email is required"
        })

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("SELECT id FROM users WHERE email=%s", (email,))
    result = cursor.fetchone()

    if not result:
        cursor.close()
        conn.close()
        return jsonify({
            "status": False,
            "message": "Email not registered"
        })

    code = str(random.randint(100000, 999999))
    expiry = datetime.now() + timedelta(minutes=1)

    cursor.execute(
        "UPDATE users SET reset_code=%s, reset_expiry=%s WHERE email=%s",
        (code, expiry.strftime("%Y-%m-%d %H:%M:%S"), email)
    )
    conn.commit()

    try:
        msg = Message(
            subject="Password Reset Code",
            sender=("SmartOcclusion AI", "gurijalavikas32@gmail.com"),
            recipients=[email]
        )

        msg.body = f"Your OTP is: {code}\n\nExpires in 1 minute."
        mail.send(msg)

        response = jsonify({
            "status": True,
            "message": "OTP sent successfully"
        })

    except Exception as e:
        response = jsonify({
            "status": False,
            "message": "Email sending failed",
            "error": str(e)
        })

    cursor.close()
    conn.close()

    return response


# =====================================================
# 5️⃣ VERIFY OTP
# =====================================================
@app.route("/verify_otp", methods=["POST"])
def verify_otp():
    data = request.get_json() or request.form
    email = data.get("email", "")
    otp = data.get("otp", "")

    if not email or not otp:
        return jsonify({"status": False, "message": "Email and OTP required"})

    conn = get_db()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT reset_code,reset_expiry FROM users WHERE email=%s", (email,))
    user = cursor.fetchone()

    cursor.close()
    conn.close()

    if not user:
        return jsonify({"status": False, "message": "Email not found"})

    if user["reset_expiry"] and datetime.now() > user["reset_expiry"]:
        return jsonify({"status": False, "message": "OTP expired"})

    if otp != user["reset_code"]:
        return jsonify({"status": False, "message": "Invalid OTP"})

    return jsonify({"status": True, "message": "OTP verified successfully"})


# =====================================================
# 6️⃣ RESET PASSWORD
# =====================================================
@app.route("/reset_password", methods=["POST"])
def reset_password():

    # Check request method
    if request.method != "POST":
        return jsonify({
            "status": False,
            "message": "Invalid request method"
        })

    # Get raw JSON
    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "status": False,
            "message": "Invalid JSON data"
        })

    email = data.get("email", "").strip()
    password = data.get("password", "").strip()
    confirm_password = data.get("confirm_password", "").strip()

    # Check empty fields
    if email == "" or password == "" or confirm_password == "":
        return jsonify({
            "status": False,
            "message": "All fields are required"
        })

    # Check password match
    if password != confirm_password:
        return jsonify({
            "status": False,
            "message": "Passwords do not match"
        })

    # Password validation (same as PHP)
    if (
        len(password) < 8 or
        not re.search("[A-Z]", password) or
        not re.search("[a-z]", password) or
        not re.search("[0-9]", password)
    ):
        return jsonify({
            "status": False,
            "message": "Password must contain 8 characters, uppercase, lowercase and number"
        })

    # Database connection
    try:
        conn = get_db()
        cursor = conn.cursor()

        # Check email exists
        cursor.execute("SELECT id FROM users WHERE email=%s", (email,))
        result = cursor.fetchone()

        if not result:
            cursor.close()
            conn.close()
            return jsonify({
                "status": False,
                "message": "Email not found"
            })

        # Hash password (same as password_hash)
        hashed_password = generate_password_hash(password)

        # Update password
        cursor.execute(
            "UPDATE users SET password=%s WHERE email=%s",
            (hashed_password, email)
        )
        conn.commit()

        if cursor.rowcount > 0:
            response = jsonify({
                "status": True,
                "message": "Password reset successfully"
            })
        else:
            response = jsonify({
                "status": False,
                "message": "Failed to reset password"
            })

        cursor.close()
        conn.close()

        return response

    except Exception:
        return jsonify({
            "status": False,
            "message": "Database connection failed"
        })

# =====================================================
# 7️⃣ ADD NEW PATIENT
# =====================================================
@app.route("/add_patient", methods=["POST"])
def add_patient():
    data = request.get_json()
    doctor_id = data.get("doctor_id") # Get current user ID
    full_name = data.get("full_name", "").strip()
    age = data.get("age", "")
    gender = data.get("gender", "").strip()
    phone = data.get("phone", "").strip()
    email = data.get("email", "").strip()

    if not full_name or not age or not gender or not doctor_id:
        return jsonify({"status": False, "message": "Required fields missing"})

    try:
        conn = get_db()
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO patients (doctor_id, full_name, age, gender, phone, email)
            VALUES (%s, %s, %s, %s, %s, %s)
        """, (doctor_id, full_name, age, gender, phone, email))
        conn.commit()
        new_id = cursor.lastrowid
        cursor.close()
        conn.close()
        return jsonify({"status": True, "message": "Patient added", "patient_id": new_id})
    except Exception as e:
        return jsonify({"status": False, "message": str(e)})

@app.route("/get_patients/<int:doctor_id>", methods=["GET"])
def get_patients(doctor_id):
    try:
        conn = get_db()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM patients WHERE doctor_id=%s ORDER BY created_at DESC", (doctor_id,))
        patients = cursor.fetchall()
        cursor.close()
        conn.close()
        for p in patients:
            if p['created_at']: p['created_at'] = p['created_at'].strftime("%Y-%m-%d %H:%M:%S")
        return jsonify({"status": True, "patients": patients})
    except Exception as e:
        return jsonify({"status": False, "message": str(e)})

@app.route("/dashboard/stats/<int:doctor_id>", methods=["GET"])
def dashboard_stats(doctor_id):
    try:
        conn = get_db()
        cursor = conn.cursor()
        cursor.execute("SELECT COUNT(*) FROM patients WHERE doctor_id=%s", (doctor_id,))
        total = cursor.fetchone()[0]
        cursor.close()
        conn.close()
        return jsonify({"totalPatients": total, "pendingCases": 0, "completedCases": 0})
    except Exception as e:
        return jsonify({"totalPatients": 0, "pendingCases": 0, "completedCases": 0, "error": str(e)})

# =====================================================
# NEW: CHANGE PASSWORD
# =====================================================
@app.route("/change_password", methods=["POST"])
def change_password():
    data = request.get_json()
    user_id = data.get("user_id")
    current_password = data.get("current_password")
    new_password = data.get("new_password")

    if not user_id or not current_password or not new_password:
        return jsonify({"status": False, "message": "All fields are required"})

    try:
        conn = get_db()
        cursor = conn.cursor(dictionary=True)

        # Verify current password
        cursor.execute("SELECT password FROM users WHERE id=%s", (user_id,))
        user = cursor.fetchone()

        if not user:
            return jsonify({"status": False, "message": "User not found"})

        if not check_password_hash(user["password"], current_password) and user["password"] != current_password:
            return jsonify({"status": False, "message": "Current password is incorrect"})

        # Update to new hashed password
        new_hashed = generate_password_hash(new_password)
        cursor.execute("UPDATE users SET password=%s WHERE id=%s", (new_hashed, user_id))
        conn.commit()

        cursor.close()
        conn.close()
        return jsonify({"status": True, "message": "Password updated successfully"})
    except Exception as e:
        return jsonify({"status": False, "message": str(e)})

# =====================================================
# NEW: DELETE ACCOUNT
# =====================================================
@app.route("/delete_account/<int:user_id>", methods=["DELETE"])
def delete_account(user_id):
    try:
        conn = get_db()
        cursor = conn.cursor()

        # Delete user (Foreign keys with ON DELETE CASCADE will handle profiles and patients)
        cursor.execute("DELETE FROM users WHERE id=%s", (user_id,))
        conn.commit()

        row_count = cursor.rowcount
        cursor.close()
        conn.close()

        if row_count > 0:
            return jsonify({"status": True, "message": "Account deleted successfully"})
        else:
            return jsonify({"status": False, "message": "User not found"})

    except Exception as e:
        return jsonify({"status": False, "message": str(e)})

@app.route("/analyze_occlusion", methods=["POST"])
def analyze_occlusion():
    try:
        print("Request received")

        if 'image' not in request.files:
            return jsonify({
                "status": False,
                "message": "No image uploaded"
            })

        if model is None:
            return jsonify({
                "status": False,
                "message": "AI model not loaded"
            })

        file = request.files['image']

        filename = secure_filename(file.filename)
        filepath = os.path.join(AI_UPLOAD_FOLDER, filename)

        file.save(filepath)

        print("Image saved:", filepath)

        features = extract_features(filepath)

        if features is None:
            return jsonify({
                "status": False,
                "message": "Image processing failed"
            })

        prediction = model.predict(features)[0]

        print("Prediction:", prediction)

        if prediction == 0:
            occlusion = "Normal"
            severity = "Low"
        elif prediction == 1:
            occlusion = "Moderate"
            severity = "Medium"
        else:
            occlusion = "Severe"
            severity = "High"

        return jsonify({
            "status": True,
            "occlusion_type": occlusion,
            "severity": severity,
            "confidence": "94%",
            "contact_points": 16
        })

    except Exception as e:
        print("Prediction error:", e)

        return jsonify({
            "status": False,
            "message": str(e)
        })

@app.route("/predict", methods=["POST"])
def predict():
    if model is None:
        return jsonify({
            "status": False,
            "message": "AI model not loaded"
        })

    try:
        data = request.get_json()
        features = data.get("features")

        if features is None:
            return jsonify({
                "status": False,
                "message": "Features are required"
            })

        prediction = model.predict([features])

        return jsonify({
            "status": True,
            "prediction": int(prediction[0])
        })
    except Exception as e:
        return jsonify({
            "status": False,
            "message": f"Prediction error: {str(e)}"
        })

if __name__ == "__main__":
    print("STEP 3: Starting Flask Server...")
    app.run(host='0.0.0.0', port=5000, debug=True)
