import type { CardType } from '@/types/payment';

export function detectCardType(cardNumber: string): CardType {
  const cleaned = cardNumber.replace(/\s/g, '');

  if (!cleaned) return 'unknown';

  if (/^3[47]/.test(cleaned)) return 'amex';

  if (/^4/.test(cleaned)) return 'visa';

  if (/^5[1-5]/.test(cleaned) || /^2[2-7]/.test(cleaned)) return 'mastercard';

  return 'unknown';
}

export function getCardTypeName(cardType: CardType): string {
  const names: Record<CardType, string> = {
    visa: 'Visa',
    mastercard: 'Mastercard',
    amex: 'American Express',
    unknown: '',
  };
  return names[cardType];
}

export function getCvvLength(cardType: CardType): number {
  return cardType === 'amex' ? 4 : 3;
}

export function getCardNumberLength(cardType: CardType): number {
  return cardType === 'amex' ? 15 : 16;
}

export function getLastFourDigits(cardNumber: string): string {
  const cleaned = cardNumber.replace(/\s/g, '');
  return cleaned.slice(-4);
}

export function getCardGradient(cardType: CardType): string {
  const gradients: Record<CardType, string> = {
    visa: 'from-blue-600 via-blue-500 to-indigo-600',
    mastercard: 'from-orange-500 via-red-500 to-pink-600',
    amex: 'from-emerald-500 via-teal-500 to-cyan-600',
    unknown: 'from-slate-600 via-slate-500 to-slate-700',
  };
  return gradients[cardType];
}
