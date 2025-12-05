export type LocationType = "Delhi" | "Mumbai" | "Bangalore" | "Chennai" | "Kolkata" | "Hyderabad";
export type PayeeType = "person" | "merchant" | "unknown";

export interface TransactionInput {
  amount: number;
  device_id: string;
  location: LocationType;
  payee_type: PayeeType;
  failed_attempts: number;
  rapid_transactions: number;
  small_test_txn: number;
}

export interface PredictionResponse {
  is_fraud: boolean;
  confidence: number;
  prediction_label: string;
}