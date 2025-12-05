import { useState, useEffect } from 'react';
import { TransactionForm } from './components/TransactionForm';
import { PredictionResult } from './components/PredictionResult';
import { predictFraud, checkHealth } from './services/api';
import { Alert, AlertDescription } from '@/components/ui/alert';
import type { TransactionInput, PredictionResponse } from './types/transaction';

function App() {
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [apiStatus, setApiStatus] = useState<'checking' | 'online' | 'offline'>('checking');

  useEffect(() => {
    checkHealth()
      .then(() => setApiStatus('online'))
      .catch(() => setApiStatus('offline'));
  }, []);

  const handleSubmit = async (transaction: TransactionInput) => {
    setIsLoading(true);
    setError(null);
    setPrediction(null);

    try {
      const result = await predictFraud(transaction);
      setPrediction(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold tracking-tight">UPI Fraud Detection</h1>
            <p className="text-muted-foreground">
              AI-powered fraud detection system for UPI transactions
            </p>
          </div>

          {apiStatus === 'offline' && (
            <Alert variant="destructive">
              <AlertDescription>
                Backend API is offline. Please start the FastAPI server on port 8000.
              </AlertDescription>
            </Alert>
          )}

          {apiStatus === 'online' && (
            <Alert>
              <AlertDescription>
                ✅ System is ready. Enter transaction details below.
              </AlertDescription>
            </Alert>
          )}

          <TransactionForm onSubmit={handleSubmit} isLoading={isLoading} />
          
          <PredictionResult prediction={prediction} error={error} />
        </div>
      </div>
    </div>
  );
}

export default App;