import pandas as pd
from app.schemas.prediction import PredictionRequest
import json
import os

valid_locations = set()
try:
    loc_path = os.path.join(os.path.dirname(__file__), "../../models/locations.json")
    with open(loc_path, "r") as f:
        valid_locations = set(json.load(f))
except:
    pass

def preprocess_request(request: PredictionRequest) -> pd.DataFrame:
    loc = request.location
    if valid_locations and loc not in valid_locations:
        loc = "other"
    data = {
        "carpet_area_sqft": [request.carpet_area_sqft],
        "floor_num": [request.floor_num],
        "bathroom": [request.bathroom],
        "balcony": [request.balcony],
        "location_grouped": [loc],
        "Furnishing": [request.furnishing],
        "Transaction": [request.transaction],
        "Ownership": [request.ownership],
        "facing": [request.facing]
    }
    return pd.DataFrame(data)
