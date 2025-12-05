import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { TransactionInput, LocationType, PayeeType } from '../types/transaction';

interface TransactionFormProps {
  onSubmit: (transaction: TransactionInput) => void;
  isLoading: boolean;
}

const locations: LocationType[] = ["Delhi", "Mumbai", "Bangalore", "Chennai", "Kolkata", "Hyderabad"];
const payeeTypes: PayeeType[] = ["person", "merchant", "unknown"];

export function TransactionForm({ onSubmit, isLoading }: TransactionFormProps) {
  const [formData, setFormData] = useState<TransactionInput>({
    amount: 1000,
    device_id: 'device_1',
    location: 'Mumbai',
    payee_type: 'merchant',
    failed_attempts: 0,
    rapid_transactions: 0,
    small_test_txn: 0,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleNumberChange = (field: keyof TransactionInput) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value) || 0;
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleTextChange = (field: keyof TransactionInput) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Transaction Details</CardTitle>
        <CardDescription>Enter the transaction information to check for fraud</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount (₹)</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                min="0"
                value={formData.amount}
                onChange={handleNumberChange('amount')}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="device_id">Device ID</Label>
              <Input
                id="device_id"
                type="text"
                value={formData.device_id}
                onChange={handleTextChange('device_id')}
                placeholder="e.g., device_1"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Select
                value={formData.location}
                onValueChange={(value) => setFormData(prev => ({ ...prev, location: value as LocationType }))}
              >
                <SelectTrigger id="location">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((loc) => (
                    <SelectItem key={loc} value={loc}>
                      {loc}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="payee_type">Payee Type</Label>
              <Select
                value={formData.payee_type}
                onValueChange={(value) => setFormData(prev => ({ ...prev, payee_type: value as PayeeType }))}
              >
                <SelectTrigger id="payee_type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {payeeTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="failed_attempts">Failed Attempts</Label>
              <Input
                id="failed_attempts"
                type="number"
                min="0"
                max="10"
                value={formData.failed_attempts}
                onChange={handleNumberChange('failed_attempts')}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="rapid_transactions">Rapid Transactions</Label>
              <Select
                value={formData.rapid_transactions.toString()}
                onValueChange={(value) => setFormData(prev => ({ ...prev, rapid_transactions: parseInt(value) }))}
              >
                <SelectTrigger id="rapid_transactions">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">No</SelectItem>
                  <SelectItem value="1">Yes</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="small_test_txn">Small Test Transaction</Label>
              <Select
                value={formData.small_test_txn.toString()}
                onValueChange={(value) => setFormData(prev => ({ ...prev, small_test_txn: parseInt(value) }))}
              >
                <SelectTrigger id="small_test_txn">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">No</SelectItem>
                  <SelectItem value="1">Yes</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? 'Analyzing...' : 'Check Transaction'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}