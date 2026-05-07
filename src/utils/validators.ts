export function isValidCardNumberLength(cardNumber: string, isAmex: boolean): boolean {
  const cleaned = cardNumber.replace(/\s/g, '');
  return isAmex ? cleaned.length === 15 : cleaned.length === 16;
}

export function isValidExpiryDate(expiry: string): boolean {
  if (!/^\d{2}\/\d{2}$/.test(expiry)) return false;

  const [monthStr, yearStr] = expiry.split('/');
  const month = parseInt(monthStr, 10);
  const year = parseInt(yearStr, 10) + 2000;

  if (month < 1 || month > 12) return false;

  const now = new Date();
  const currentMonth = now.getMonth() + 1;
  const currentYear = now.getFullYear();

  if (year < currentYear) return false;
  if (year === currentYear && month < currentMonth) return false;

  return true;
}

export function isValidCvv(cvv: string, isAmex: boolean): boolean {
  const expectedLength = isAmex ? 4 : 3;
  return /^\d+$/.test(cvv) && cvv.length === expectedLength;
}

export function isValidAmount(amount: string): boolean {
  const num = parseFloat(amount);
  return !isNaN(num) && num > 0;
}

export function isValidCardholderName(name: string): boolean {
  return name.trim().length >= 2 && /^[a-zA-Z\s'.,-]+$/.test(name.trim());
}
