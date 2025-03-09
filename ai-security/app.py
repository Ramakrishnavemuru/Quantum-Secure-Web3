from flask import Flask, request, jsonify
import joblib
import numpy as np
from scripts.detect_threats import detect_threat

app = Flask(__name__)
model = joblib.load("models/threat_detection_model.pkl")

@app.route('/detect', methods=['POST'])
def detect():
    data = request.json.get("transaction_data")
    threat = detect_threat(model, np.array(data).reshape(1, -1))
    return jsonify({"threat_detected": bool(threat)})

if __name__ == '__main__':
    app.run(debug=True)