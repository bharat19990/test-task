'use client';

import { useCallback, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { paymentSchema, type PaymentSchemaType } from '@/schemas/paymentSchema';
import { detectCardType } from '@/utils/cardUtils';
import type { CardType } from '@/types/payment';

export function usePaymentForm() {
  const form = useForm<PaymentSchemaType>({
    resolver: zodResolver(paymentSchema),
    mode: 'onTouched',
    defaultValues: {
      cardholderName: '',
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      amount: '',
      currency: 'INR',
    },
  });

  const cardNumber = form.watch('cardNumber');

  const cardType: CardType = useMemo(() => detectCardType(cardNumber), [cardNumber]);

  const resetForm = useCallback(() => {
    form.reset();
  }, [form]);

  return {
    form,
    cardType,
    resetForm,
  };
}
