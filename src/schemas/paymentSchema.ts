import { z } from 'zod';

export const paymentSchema = z.object({
  cardholderName: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .regex(/^[a-zA-Z\s'.,-]+$/, 'Name contains invalid characters'),

  cardNumber: z
    .string()
    .min(1, 'Card number is required')
    .refine(
      (val) => {
        const cleaned = val.replace(/\s/g, '');
        return cleaned.length === 15 || cleaned.length === 16;
      },
      { message: 'Invalid card number length' }
    ),

  expiryDate: z
    .string()
    .regex(/^\d{2}\/\d{2}$/, 'Use MM/YY format')
    .refine(
      (val) => {
        const [monthStr, yearStr] = val.split('/');
        const month = parseInt(monthStr, 10);
        const year = parseInt(yearStr, 10) + 2000;
        if (month < 1 || month > 12) return false;
        const now = new Date();
        const currentMonth = now.getMonth() + 1;
        const currentYear = now.getFullYear();
        if (year < currentYear) return false;
        if (year === currentYear && month < currentMonth) return false;
        return true;
      },
      { message: 'Card has expired' }
    ),

  cvv: z
    .string()
    .min(3, 'CVV is too short')
    .max(4, 'CVV is too long')
    .regex(/^\d+$/, 'CVV must be numeric'),

  amount: z
    .string()
    .min(1, 'Amount is required')
    .refine(
      (val) => {
        const num = parseFloat(val);
        return !isNaN(num) && num > 0;
      },
      { message: 'Amount must be greater than 0' }
    )
    .refine(
      (val) => {
        const num = parseFloat(val);
        return num <= 1000000;
      },
      { message: 'Amount exceeds maximum limit' }
    ),

  currency: z.enum(['INR', 'USD'], {
    message: 'Please select a currency',
  }),
});

export type PaymentSchemaType = z.infer<typeof paymentSchema>;
