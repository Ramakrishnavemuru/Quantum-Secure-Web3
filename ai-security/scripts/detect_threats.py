import numpy as np

def detect_threat(model, data):
    prediction = model.predict(data)
    return prediction[0]
