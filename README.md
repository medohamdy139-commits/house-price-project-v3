# House Price Predictor 🏡

An end-to-end Machine Learning web application for predicting house prices based on various property features.

## 🚀 Features
- **Machine Learning Model:** Trained on Indian real estate data using Random Forest.
- **FastAPI Backend:** High-performance REST API serving the ML model.
- **React Frontend:** Modern, responsive UI built with Vite and TypeScript.

## 💻 Tech Stack
- **Data Science:** Python, pandas, scikit-learn, Jupyter Notebook
- **Backend:** FastAPI, Uvicorn
- **Frontend:** React, TypeScript, Vite, React Router

## 📁 Project Structure
```text
house-price-project/
├── backend/          # FastAPI server and ML prediction logic
├── frontend/         # React SPA (Vite + TS)
├── notebooks/        # Jupyter notebooks for EDA and model training
│   ├── data/         # Datasets
│   ├── house_price_model.ipynb
│   ├── house_price.pkl
│   └── locations.json
```

## 🛠️ Setup Instructions

### 🚀 Quick Start (Recommended)

**Option 1: Using the provided script (Windows)**
Just double-click the `start.bat` file in the root folder, or run it from the terminal:
```bash
.\start.bat
```
This will automatically open two new terminal windows, start both the backend and frontend servers, and make them ready to use.

**Option 2: Using Docker**
If you have Docker installed, you can start the entire stack with a single command:
```bash
docker-compose up --build
```

---

### Manual Setup

If you prefer to start them manually:

#### 1. Backend Setup
```bash
cd backend
# Create and activate virtual environment
python -m venv .venv
.\.venv\Scripts\activate

# Start the API server
python -m uvicorn app.main:app --reload --port 8000
```

### 2. Frontend Setup
```bash
cd frontend
# Install dependencies
npm install

# Start the development server
npm run dev
```

Visit `http://localhost:5173` to view the app!

## 🎓 Academic Project
Developed as an End-to-End Machine Learning academic project.
