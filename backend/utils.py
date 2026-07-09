import joblib
import numpy as np
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_PATH = os.path.join(BASE_DIR, "model", "house_price_model.pkl")

model = joblib.load(MODEL_PATH)


def predict_price(features):
    features = np.array(features, dtype=float).reshape(1, -1)
    prediction = model.predict(features)
    return float(prediction[0])