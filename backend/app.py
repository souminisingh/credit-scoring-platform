from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
CORS(app)

# Load Model
model = joblib.load("models/credit_model.pkl")


@app.route("/")
def home():
    return jsonify({
        "message": "Credit Scoring API Running"
    })


@app.route("/predict", methods=["POST"])
def predict():

    try:
        data = request.json

        features = np.array([
            [
                float(data["Age"]),
                float(data["Income"]),
                float(data["Debt"]),
                float(data["Savings"]),
                float(data["LoanAmount"]),
                float(data["CreditCards"]),
                float(data["MissedPayments"]),
                float(data["YearsEmployed"])
            ]
        ])

        prediction = model.predict(features)[0]

        result = "Low Risk" if prediction == 1 else "High Risk"

        return jsonify({
            "prediction": int(prediction),
            "risk": result
        })

    except Exception as e:
        return jsonify({
            "error": str(e)
        })


if __name__ == "__main__":
    app.run(debug=True)