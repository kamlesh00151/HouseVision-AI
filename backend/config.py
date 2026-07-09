import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_PATH = os.path.join(
    BASE_DIR,
    "model",
    "house_price_model.pkl"
)

COLUMN_PATH = os.path.join(
    BASE_DIR,
    "model",
    "columns.pkl"
)