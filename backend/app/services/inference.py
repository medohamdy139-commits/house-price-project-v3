import joblib
import numpy as np
import pandas as pd
import os

model = None

def load_model():
    global model
    model_path = os.path.join(os.path.dirname(__file__), "../../models/house_price.pkl")
    model = joblib.load(model_path)

def predict(df: pd.DataFrame) -> float:
    if model is None:
        raise ValueError("Model is not loaded")
    pred_log = model.predict(df)[0]
    return float(np.expm1(pred_log))
