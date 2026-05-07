import { create } from 'zustand';
import type { PaymentStatus, PaymentStoreState, Transaction } from '@/types/payment';
import { MAX_RETRY_ATTEMPTS } from '@/utils/constants';

export const usePaymentStore = create<PaymentStoreState>((set, get) => ({
  status: 'idle',
  currentTransactionId: null,
  retryState: {
    currentAttempt: 0,
    maxAttempts: MAX_RETRY_ATTEMPTS,
    canRetry: true,
  },
  failureReason: null,
  transactions: [],

  setStatus: (status: PaymentStatus) => set({ status }),

  startPayment: (transactionId: string) =>
    set({
      status: 'processing',
      currentTransactionId: transactionId,
      failureReason: null,
    }),

  completePayment: (status: PaymentStatus, reason?: string) =>
    set({
      status,
      failureReason: reason ?? null,
    }),

  incrementAttempt: () =>
    set((state) => {
      const nextAttempt = state.retryState.currentAttempt + 1;
      return {
        retryState: {
          ...state.retryState,
          currentAttempt: nextAttempt,
          canRetry: nextAttempt < state.retryState.maxAttempts,
        },
      };
    }),

  resetPayment: () =>
    set({
      status: 'idle',
      currentTransactionId: null,
      retryState: {
        currentAttempt: 0,
        maxAttempts: MAX_RETRY_ATTEMPTS,
        canRetry: true,
      },
      failureReason: null,
    }),

  addTransaction: (transaction: Transaction) =>
    set((state) => {
      const existingIndex = state.transactions.findIndex(
        (t) => t.transactionId === transaction.transactionId
      );

      if (existingIndex >= 0) {
        const updated = [...state.transactions];
        updated[existingIndex] = transaction;
        return { transactions: updated };
      }

      return { transactions: [transaction, ...state.transactions] };
    }),

  updateTransaction: (transactionId: string, updates: Partial<Transaction>) =>
    set((state) => {
      const updated = state.transactions.map((t) =>
        t.transactionId === transactionId ? { ...t, ...updates } : t
      );
      return { transactions: updated };
    }),

  loadTransactions: (transactions: Transaction[]) => set({ transactions }),
}));
