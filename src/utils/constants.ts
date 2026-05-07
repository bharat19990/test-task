import type { Currency } from '@/types/payment';

export const MAX_RETRY_ATTEMPTS = 3;
export const PROCESSING_DELAY_MS = 2000;
export const TIMEOUT_DURATION_MS = 6000;
export const API_ENDPOINT = '/api/pay';

export interface CurrencyOption {
  value: Currency;
  label: string;
  symbol: string;
}

export const CURRENCY_OPTIONS: CurrencyOption[] = [
  { value: 'INR', label: 'Indian Rupee', symbol: '₹' },
  { value: 'USD', label: 'US Dollar', symbol: '$' },
];

export const CARD_NUMBER_MAX_LENGTH = 19;
export const AMEX_CARD_NUMBER_MAX_LENGTH = 17;

export const CVV_LENGTH = 3;
export const AMEX_CVV_LENGTH = 4;

export const STORAGE_KEYS = {
  TRANSACTIONS: 'payment-gateway-transactions',
} as const;

export const ANIMATION = {
  FAST: 0.15,
  NORMAL: 0.3,
  SLOW: 0.5,
  SPRING: { type: 'spring' as const, stiffness: 300, damping: 30 },
} as const;
