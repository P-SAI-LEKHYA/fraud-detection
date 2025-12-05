# UPI Fraud Detection System

A full-stack application for detecting fraudulent UPI transactions using machine learning.

## Features

- **Machine Learning Model**: Decision Tree Classifier trained on UPI transaction data
- **Real-time Predictions**: Instant fraud detection with confidence scores
- **Modern UI**: Built with React, TypeScript, Tailwind CSS v4, and shadcn components
- **FastAPI Backend**: High-performance Python API for serving predictions

## Project Structure

```
fraud/
├── backend/              # FastAPI backend
│   ├── main.py          # API server and ML model
│   └── requirements.txt # Python dependencies
├── frontend/            # React frontend
│   ├── src/
│   │   ├── components/  # UI components
│   │   ├── services/    # API client
│   │   ├── types/       # TypeScript types
│   │   └── App.tsx      # Main app component
│   └── package.json
├── load.py              # Original ML model training script
└── upi_transactions_simulated.csv  # Training dataset

```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment (optional but recommended):
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Start the FastAPI server:
```bash
python main.py
```

The API will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Usage

1. **Start the Backend**: Run the FastAPI server (it will automatically train the model on startup)
2. **Start the Frontend**: Run the React development server
3. **Open the App**: Navigate to `http://localhost:5173` in your browser
4. **Enter Transaction Details**:
   - Amount (₹)
   - Device ID
   - Location (Delhi, Mumbai, Bangalore, Chennai, Kolkata, Hyderabad)
   - Payee Type (person, merchant, unknown)
   - Failed Attempts (0-10)
   - Rapid Transactions (Yes/No)
   - Small Test Transaction (Yes/No)
5. **Get Prediction**: Click "Check Transaction" to receive fraud prediction

## API Endpoints

- `GET /` - API status
- `GET /health` - Health check and model status
- `POST /predict` - Predict fraud for a transaction
- `GET /model-info` - Get model information

## Technology Stack

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS v4
- shadcn/ui components

### Backend
- FastAPI
- scikit-learn
- pandas
- NumPy
- Pydantic

## Model Information

- **Algorithm**: Decision Tree Classifier
- **Features**: amount, device_id, location, payee_type, failed_attempts, rapid_transactions, small_test_txn
- **Training Data**: 1500+ UPI transactions
- **Output**: Binary classification (Fraud/Not Fraud) with confidence score

## Development

### Frontend Development
```bash
cd frontend
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Backend Development
```bash
cd backend
python main.py   # Start server with auto-reload
```

## License

MIT