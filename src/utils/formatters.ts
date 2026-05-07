import type { CardType, Currency } from '@/types/payment';
import { CURRENCY_OPTIONS } from './constants';

export function formatCardNumber(value: string, cardType: CardType): string {
  const cleaned = value.replace(/\D/g, '');

  if (cardType === 'amex') {
    const maxLen = 15;
    const truncated = cleaned.slice(0, maxLen);
    const parts: string[] = [];
    if (truncated.length > 0) parts.push(truncated.slice(0, 4));
    if (truncated.length > 4) parts.push(truncated.slice(4, 10));
    if (truncated.length > 10) parts.push(truncated.slice(10, 15));
    return parts.join(' ');
  }

  const maxLen = 16;
  const truncated = cleaned.slice(0, maxLen);
  return truncated.replace(/(.{4})/g, '$1 ').trim();
}

export function formatExpiryDate(value: string): string {
  const cleaned = value.replace(/\D/g, '');
  const truncated = cleaned.slice(0, 4);

  if (truncated.length >= 3) {
    return `${truncated.slice(0, 2)}/${truncated.slice(2)}`;
  }
  if (truncated.length === 2 && value.length > 2) {
    return `${truncated}/`;
  }
  return truncated;
}

export function formatAmount(amount: number, currency: Currency): string {
  const option = CURRENCY_OPTIONS.find((c) => c.value === currency);
  const symbol = option?.symbol ?? '';

  return `${symbol}${amount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function maskCardNumber(cardNumber: string): string {
  const cleaned = cardNumber.replace(/\s/g, '');
  if (cleaned.length <= 4) return cleaned;
  const lastFour = cleaned.slice(-4);
  const masked = '•'.repeat(cleaned.length - 4);
  const full = masked + lastFour;
  return full.replace(/(.{4})/g, '$1 ').trim();
}

export function formatTimestamp(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
}

export function getCurrencySymbol(currency: Currency): string {
  const option = CURRENCY_OPTIONS.find((c) => c.value === currency);
  return option?.symbol ?? '';
}
