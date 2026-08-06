@echo off
echo Starting House Price Predictor...

echo.
echo [1/2] Starting Backend API...
start cmd /k "cd backend && python -m uvicorn app.main:app --reload --port 8000"

echo.
echo [2/2] Starting Frontend...
start cmd /k "cd frontend && npm run dev"

echo.
echo Both servers are starting in new windows!
echo Frontend will be available at http://localhost:5173
echo Backend API will be available at http://localhost:8000
