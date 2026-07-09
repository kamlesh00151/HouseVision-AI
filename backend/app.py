from flask import Flask, request, jsonify
from flask_cors import CORS

from utils import predict_price

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return """
    <h1>🏠 House Price Prediction API</h1>
    <p>Backend is running successfully.</p>
    """



@app.route("/predict", methods=["POST"])
def predict():

    data = request.get_json()

    features = [
    float(data["area"]),
    int(data["bedrooms"]),
    int(data["bathrooms"]),
    int(data["stories"]),
    int(data["mainroad"]),
    int(data["guestroom"]),
    int(data["basement"]),
    int(data["hotwaterheating"]),
    int(data["airconditioning"]),
    int(data["parking"]),
    int(data["prefarea"]),
    int(data["furnishingstatus_semi-furnished"]),
    int(data["furnishingstatus_unfurnished"])
]

    prediction = predict_price(features)

    return jsonify({

        "predicted_price": round(prediction, 2)

    })


if __name__ == "__main__":
    app.run(debug=True)