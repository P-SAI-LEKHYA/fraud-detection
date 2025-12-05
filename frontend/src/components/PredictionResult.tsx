import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { PredictionResponse } from '../types/transaction';

interface PredictionResultProps {
  prediction: PredictionResponse | null;
  error: string | null;
}

export function PredictionResult({ prediction, error }: PredictionResultProps) {
  if (error) {
    return (
      <Alert variant="destructive">
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (!prediction) {
    return null;
  }

  const isFraud = prediction.is_fraud;
  const confidencePercent = (prediction.confidence * 100).toFixed(1);

  return (
    <Card className={isFraud ? 'border-destructive' : 'border-success'}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Prediction Result</span>
          <Badge 
            className={isFraud ? 'bg-destructive text-destructive-foreground' : 'bg-success text-success-foreground'}
          >
            {prediction.prediction_label}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Status:</span>
            <span className={`font-semibold ${isFraud ? 'text-destructive' : 'text-success'}`}>
              {isFraud ? '⚠️ Fraudulent' : '✅ Safe'}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Confidence:</span>
            <span className="font-semibold">{confidencePercent}%</span>
          </div>

          <div className="w-full bg-muted rounded-full h-2.5">
            <div
              className={`h-2.5 rounded-full ${isFraud ? 'bg-destructive' : 'bg-success'}`}
              style={{ width: `${confidencePercent}%` }}
            />
          </div>

          {isFraud && (
            <Alert variant="destructive">
              <AlertDescription>
                This transaction shows characteristics of fraudulent activity. Please review carefully before proceeding.
              </AlertDescription>
            </Alert>
          )}
        </div>
      </CardContent>
    </Card>
  );
}