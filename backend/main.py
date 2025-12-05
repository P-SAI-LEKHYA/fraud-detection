from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import numpy as np
from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
import pickle
import os
from typing import Literal

app = FastAPI(title="UPI Fraud Detection API")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global variables for model and encoders
model = None
le_device = None
le_location = None
le_payee = None

class TransactionInput(BaseModel):
    amount: float
    device_id: str
    location: Literal["Delhi", "Mumbai", "Bangalore", "Chennai", "Kolkata", "Hyderabad"]
    payee_type: Literal["person", "merchant", "unknown"]
    failed_attempts: int
    rapid_transactions: int
    small_test_txn: int

class PredictionResponse(BaseModel):
    is_fraud: bool
    confidence: float
    prediction_label: str

def safe_transform(le: LabelEncoder, value: str) -> int:
    """Safely transform a value using LabelEncoder"""
    if value in le.classes_:
        return le.transform([value])[0]
    else:
        return -1

def train_model():
    """Train the fraud detection model"""
    global model, le_device, le_location, le_payee
    
    # Load dataset
    csv_path = "../upi_transactions_simulated.csv"
    if not os.path.exists(csv_path):
        raise FileNotFoundError(f"Dataset not found at {csv_path}")
    
    df = pd.read_csv(csv_path)
    
    # Convert timestamp to datetime and drop
    df['timestamp'] = pd.to_datetime(df['timestamp'])
    df = df.drop("timestamp", axis=1)
    
    # Encode categorical columns
    le_device = LabelEncoder()
    le_location = LabelEncoder()
    le_payee = LabelEncoder()
    
    df['device_id'] = le_device.fit_transform(df['device_id'])
    df['location'] = le_location.fit_transform(df['location'])
    df['payee_type'] = le_payee.fit_transform(df['payee_type'])
    
    # Split features and label
    X = df.drop("is_fraud", axis=1)
    y = df["is_fraud"]
    
    # Split train/test
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)
    
    # Train Decision Tree
    model = DecisionTreeClassifier(random_state=42)
    model.fit(X_train, y_train)
    
    # Calculate accuracy
    accuracy = model.score(X_test, y_test)
    print(f"Model trained with accuracy: {accuracy:.2%}")

@app.on_event("startup")
async def startup_event():
    """Train model on startup"""
    try:
        train_model()
        print("Model training completed successfully")
    except Exception as e:
        print(f"Error training model: {e}")
        raise

@app.get("/")
async def root():
    return {"message": "UPI Fraud Detection API", "status": "running"}

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "model_loaded": model is not None
    }

@app.post("/predict", response_model=PredictionResponse)
async def predict_fraud(transaction: TransactionInput):
    """Predict if a transaction is fraudulent"""
    if model is None:
        raise HTTPException(status_code=503, detail="Model not loaded")
    
    try:
        # Encode the input
        encoded_device = safe_transform(le_device, transaction.device_id)
        encoded_location = safe_transform(le_location, transaction.location)
        encoded_payee = safe_transform(le_payee, transaction.payee_type)
        
        # Create feature array
        features = np.array([[
            transaction.amount,
            encoded_device,
            encoded_location,
            encoded_payee,
            transaction.failed_attempts,
            transaction.rapid_transactions,
            transaction.small_test_txn
        ]])
        
        # Make prediction
        prediction = model.predict(features)[0]
        probabilities = model.predict_proba(features)[0]
        confidence = float(max(probabilities))
        
        return PredictionResponse(
            is_fraud=bool(prediction),
            confidence=confidence,
            prediction_label="Fraud Detected" if prediction else "Transaction Safe"
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")

@app.get("/model-info")
async def get_model_info():
    """Get information about the trained model"""
    if model is None:
        raise HTTPException(status_code=503, detail="Model not loaded")
    
    return {
        "model_type": "DecisionTreeClassifier",
        "features": ["amount", "device_id", "location", "payee_type", "failed_attempts", "rapid_transactions", "small_test_txn"],
        "locations": le_location.classes_.tolist(),
        "payee_types": le_payee.classes_.tolist(),
        "device_count": len(le_device.classes_)
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)