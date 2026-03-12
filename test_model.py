import joblib

print("Loading model...")

try:
    model = joblib.load("model.pkl")
    print("✓ Model loaded successfully!")
    print("Model type:", type(model))
    print("Model attributes:", dir(model)[:5])
except Exception as e:
    print("✗ MODEL LOAD ERROR:", e)
    print("Error type:", type(e).__name__)
    import traceback
    traceback.print_exc()
