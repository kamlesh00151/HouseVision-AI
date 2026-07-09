from flask import Blueprint
from flask import jsonify
from flask import request

from backend.services.predictor import predictor

predict_bp = Blueprint(
    "predict",
    __name__
)


@predict_bp.route("/predict", methods=["POST"])
def predict():

    try:

        data = request.json

        features = [

            data["area"],
            data["bedrooms"],
            data["bathrooms"],
            data["stories"],
            data["mainroad"],
            data["guestroom"],
            data["basement"],
            data["hotwaterheating"],
            data["airconditioning"],
            data["parking"],
            data["prefarea"],
            data["furnishingstatus_semi-furnished"],
            data["furnishingstatus_unfurnished"]

        ]

        prediction = predictor.predict(features)

        return jsonify({

            "success": True,
            "predicted_price": round(prediction, 2)

        })

    except Exception as e:

        return jsonify({

            "success": False,
            "error": str(e)

        })