import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { PredictionRequest } from "../types/prediction";
import { predictPrice } from "../api/predictionClient";
import locations from "../locations.json";

export default function PredictionForm() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<PredictionRequest>({
    location: locations[0] || "other",
    carpet_area_sqft: 1000,
    floor_num: 1,
    bathroom: 2,
    balcony: 1,
    furnishing: "Unfurnished",
    transaction: "Resale",
    ownership: "Freehold",
    facing: "East",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: ["carpet_area_sqft", "floor_num", "bathroom", "balcony"].includes(name)
        ? Number(value)
        : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (formData.carpet_area_sqft <= 0) {
      setError("Carpet area must be greater than 0");
      return;
    }
    
    setLoading(true);
    try {
      const response = await predictPrice(formData);
      navigate("/result", { state: { price: response.predicted_price, data: formData } });
    } catch (err) {
      setError("An error occurred while fetching the prediction.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="prediction-form" onSubmit={handleSubmit}>
      {error && <div className="error-message">{error}</div>}
      
      <div className="form-group">
        <label>Location</label>
        <select name="location" value={formData.location} onChange={handleChange}>
          {locations.map((loc) => (
            <option key={loc as string} value={loc as string}>{loc as string}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Carpet Area (sqft)</label>
        <input type="number" name="carpet_area_sqft" value={formData.carpet_area_sqft} onChange={handleChange} required min="1" />
      </div>

      <div className="form-group">
        <label>Floor Number</label>
        <input type="number" name="floor_num" value={formData.floor_num} onChange={handleChange} required />
      </div>

      <div className="form-group">
        <label>Bathrooms</label>
        <input type="number" name="bathroom" value={formData.bathroom} onChange={handleChange} required min="0" />
      </div>

      <div className="form-group">
        <label>Balconies</label>
        <input type="number" name="balcony" value={formData.balcony} onChange={handleChange} required min="0" />
      </div>

      <div className="form-group">
        <label>Furnishing</label>
        <select name="furnishing" value={formData.furnishing} onChange={handleChange}>
          <option value="Unfurnished">Unfurnished</option>
          <option value="Semi-Furnished">Semi-Furnished</option>
          <option value="Furnished">Furnished</option>
        </select>
      </div>

      <div className="form-group">
        <label>Transaction Type</label>
        <select name="transaction" value={formData.transaction} onChange={handleChange}>
          <option value="Resale">Resale</option>
          <option value="New Property">New Property</option>
        </select>
      </div>

      <div className="form-group">
        <label>Ownership</label>
        <select name="ownership" value={formData.ownership} onChange={handleChange}>
          <option value="Freehold">Freehold</option>
          <option value="Leasehold">Leasehold</option>
          <option value="Co-operative Society">Co-operative Society</option>
          <option value="Power of Attorney">Power of Attorney</option>
        </select>
      </div>

      <div className="form-group">
        <label>Facing</label>
        <select name="facing" value={formData.facing} onChange={handleChange}>
          <option value="East">East</option>
          <option value="West">West</option>
          <option value="North">North</option>
          <option value="South">South</option>
          <option value="North-East">North-East</option>
          <option value="North-West">North-West</option>
          <option value="South-East">South-East</option>
          <option value="South-West">South-West</option>
        </select>
      </div>

      <button type="submit" disabled={loading} className="submit-btn">
        {loading ? "Predicting..." : "Predict Price"}
      </button>
    </form>
  );
}
