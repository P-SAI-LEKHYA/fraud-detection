import type { TransactionInput, PredictionResponse } from '../types/transaction';

const API_BASE_URL = 'http://localhost:8000';

export async function predictFraud(transaction: TransactionInput): Promise<PredictionResponse> {
  const response = await fetch(`${API_BASE_URL}/predict`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(transaction),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || 'Failed to predict fraud');
  }

  return response.json();
}

export async function checkHealth(): Promise<{ status: string; model_loaded: boolean }> {
  const response = await fetch(`${API_BASE_URL}/health`);
  return response.json();
}