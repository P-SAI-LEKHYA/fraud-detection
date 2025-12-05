# Quick Start Guide

## Prerequisites
- Python 3.10+ installed
- Node.js 20+ installed
- npm or yarn package manager

## Start the Application

### Option 1: Using the start script (Mac/Linux)
```bash
./start.sh
```

### Option 2: Manual startup

**Terminal 1 - Backend:**
```bash
cd backend
pip install -r requirements.txt
python main.py
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

## Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## Test the System

1. Open http://localhost:5173 in your browser
2. Fill in the transaction form with sample data:
   - Amount: 5000
   - Device ID: device_1
   - Location: Mumbai
   - Payee Type: merchant
   - Failed Attempts: 0
   - Rapid Transactions: No
   - Small Test Transaction: No

3. Click "Check Transaction" to get the fraud prediction

## Example Test Cases

### Safe Transaction
- Amount: 2000
- Device ID: device_5
- Location: Delhi
- Payee Type: person
- Failed Attempts: 0
- Rapid Transactions: No
- Small Test Transaction: No

### Potentially Fraudulent Transaction
- Amount: 12000
- Device ID: device_unknown
- Location: Mumbai
- Payee Type: unknown
- Failed Attempts: 3
- Rapid Transactions: Yes
- Small Test Transaction: Yes

## Troubleshooting

### Backend won't start
- Ensure Python 3.10+ is installed: `python --version`
- Check if port 8000 is available
- Verify the CSV file exists: `upi_transactions_simulated.csv`

### Frontend won't start
- Ensure Node.js 20+ is installed: `node --version`
- Check if port 5173 is available
- Try deleting `node_modules` and running `npm install` again

### API connection errors
- Verify backend is running on port 8000
- Check browser console for CORS errors
- Ensure both servers are running