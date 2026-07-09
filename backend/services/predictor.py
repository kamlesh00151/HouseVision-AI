import joblib
import numpy as np
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_PATH = os.path.join(BASE_DIR, "model", "house_price_model.pkl")
COLUMN_PATH = os.path.join(BASE_DIR, "model", "columns.pkl")

model = joblib.load(MODEL_PATH)
columns = joblib.load(COLUMN_PATH)

def predict_price(features):
    features = np.array(features).reshape(1, -1)
    prediction = model.predict(features)
    return float(prediction[0])