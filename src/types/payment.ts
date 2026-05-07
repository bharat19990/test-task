export type CardType = 'visa' | 'mastercard' | 'amex' | 'unknown';

export type Currency = 'INR' | 'USD';

export type PaymentStatus = 'idle' | 'processing' | 'success' | 'failed' | 'timeout';

export interface PaymentPayload {
  transactionId: string;
  cardholderName: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  amount: number;
  currency: Currency;
}

export interface PaymentFormValues {
  cardholderName: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  amount: string;
  currency: Currency;
}

export interface PaymentSuccessResponse {
  status: 'success';
  transactionId: string;
}

export interface PaymentFailedResponse {
  status: 'failed';
  reason: string;
  transactionId: string;
}

export type PaymentResponse = PaymentSuccessResponse | PaymentFailedResponse;

export interface Transaction {
  transactionId: string;
  amount: number;
  currency: Currency;
  status: PaymentStatus;
  timestamp: string;
  attempts: number;
  cardType: CardType;
  lastFourDigits: string;
  cardholderName: string;
  failureReason?: string;
}

export interface RetryState {
  currentAttempt: number;
  maxAttempts: number;
  canRetry: boolean;
}

export interface PaymentStoreState {
  status: PaymentStatus;
  currentTransactionId: string | null;
  retryState: RetryState;
  failureReason: string | null;
  transactions: Transaction[];

  setStatus: (status: PaymentStatus) => void;
  startPayment: (transactionId: string) => void;
  completePayment: (status: PaymentStatus, reason?: string) => void;
  incrementAttempt: () => void;
  resetPayment: () => void;
  addTransaction: (transaction: Transaction) => void;
  updateTransaction: (transactionId: string, updates: Partial<Transaction>) => void;
  loadTransactions: (transactions: Transaction[]) => void;
}
