import { useLocation, useNavigate, Navigate } from "react-router-dom";

export default function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  
  if (!location.state || !location.state.price) {
    return <Navigate to="/" />;
  }

  const { price, data } = location.state;
  
  const formatPrice = (amount: number) => {
    if (amount >= 10000000) {
      return `₹ ${(amount / 10000000).toFixed(2)} Cr`;
    } else if (amount >= 100000) {
      return `₹ ${(amount / 100000).toFixed(2)} Lac`;
    } else {
      return `₹ ${amount.toLocaleString('en-IN')}`;
    }
  };

  return (
    <div className="page-container glass result-page">
      <h2>Predicted Price</h2>
      <div className="price-card glass">
        <h3>{formatPrice(price)}</h3>
      </div>
      
      <div className="property-summary glass">
        <h4>Property Summary:</h4>
        <ul>
          <li><strong>Location:</strong> {data.location}</li>
          <li><strong>Area:</strong> {data.carpet_area_sqft} sqft</li>
          <li><strong>Furnishing:</strong> {data.furnishing}</li>
        </ul>
      </div>

      <button className="back-btn" onClick={() => navigate("/")}>
        Try Another Prediction
      </button>
    </div>
  );
}
