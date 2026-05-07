'use client';

import { useCallback, useRef } from 'react';
import { usePaymentStore } from '@/store/paymentStore';
import { useTransactions } from '@/hooks/useTransactions';
import { processPayment } from '@/services/paymentService';
import { generateTransactionId, isTimeoutError, getErrorMessage } from '@/lib/helpers';
import { delay } from '@/utils/timeout';
import { PROCESSING_DELAY_MS } from '@/utils/constants';
import { detectCardType, getLastFourDigits } from '@/utils/cardUtils';
import type { PaymentFormValues, PaymentPayload, PaymentStatus, Transaction } from '@/types/payment';

export function usePayment() {
  const {
    status,
    currentTransactionId,
    retryState,
    failureReason,
    startPayment,
    completePayment,
    incrementAttempt,
    resetPayment,
  } = usePaymentStore();

  const { saveTransaction, updateTransaction } = useTransactions();

  const isProcessingRef = useRef(false);
  const transactionIdRef = useRef<string | null>(null);
  const formValuesRef = useRef<PaymentFormValues | null>(null);

  const submitPayment = useCallback(
    async (formValues: PaymentFormValues, isRetry: boolean = false) => {
      if (isProcessingRef.current) return;
      isProcessingRef.current = true;

      try {
        if (!isRetry || !transactionIdRef.current) {
          transactionIdRef.current = generateTransactionId();
        }

        formValuesRef.current = formValues;

        const transactionId = transactionIdRef.current;

        startPayment(transactionId);
        incrementAttempt();

        const payload: PaymentPayload = {
          transactionId,
          cardholderName: formValues.cardholderName,
          cardNumber: formValues.cardNumber.replace(/\s/g, ''),
          expiryDate: formValues.expiryDate,
          cvv: formValues.cvv,
          amount: parseFloat(formValues.amount),
          currency: formValues.currency,
        };

        const cardType = detectCardType(formValues.cardNumber);
        const lastFour = getLastFourDigits(formValues.cardNumber);

        const transaction: Transaction = {
          transactionId,
          amount: payload.amount,
          currency: formValues.currency,
          status: 'processing',
          timestamp: new Date().toISOString(),
          attempts: usePaymentStore.getState().retryState.currentAttempt,
          cardType,
          lastFourDigits: lastFour,
          cardholderName: formValues.cardholderName,
        };

        saveTransaction(transaction);

        const [response] = await Promise.all([
          processPayment(payload),
          delay(PROCESSING_DELAY_MS),
        ]);

        if (response.status === 'success') {
          completePayment('success');
          updateTransaction(transactionId, {
            status: 'success',
            attempts: usePaymentStore.getState().retryState.currentAttempt,
          });
        } else {
          const reason = response.reason;
          completePayment('failed', reason);
          updateTransaction(transactionId, {
            status: 'failed',
            failureReason: reason,
            attempts: usePaymentStore.getState().retryState.currentAttempt,
          });
        }
      } catch (error) {
        const resultStatus: PaymentStatus = isTimeoutError(error) ? 'timeout' : 'failed';
        const message = getErrorMessage(error);

        completePayment(resultStatus, message);

        if (transactionIdRef.current) {
          updateTransaction(transactionIdRef.current, {
            status: resultStatus,
            failureReason: message,
            attempts: usePaymentStore.getState().retryState.currentAttempt,
          });
        }
      } finally {
        isProcessingRef.current = false;
      }
    },
    [startPayment, completePayment, incrementAttempt, saveTransaction, updateTransaction]
  );

  const retryPayment = useCallback(() => {
    if (!formValuesRef.current || !retryState.canRetry) return;
    submitPayment(formValuesRef.current, true);
  }, [submitPayment, retryState.canRetry]);

  const newPayment = useCallback(() => {
    resetPayment();
    transactionIdRef.current = null;
    formValuesRef.current = null;
    isProcessingRef.current = false;
  }, [resetPayment]);

  return {
    status,
    currentTransactionId,
    retryState,
    failureReason,
    submitPayment,
    retryPayment,
    newPayment,
  };
}
