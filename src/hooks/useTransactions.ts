'use client';

import { useEffect, useCallback } from 'react';
import { usePaymentStore } from '@/store/paymentStore';
import type { Transaction } from '@/types/payment';
import { STORAGE_KEYS } from '@/utils/constants';

export function useTransactions() {
  const transactions = usePaymentStore((s) => s.transactions);
  const addTransaction = usePaymentStore((s) => s.addTransaction);
  const updateTransaction = usePaymentStore((s) => s.updateTransaction);
  const loadTransactions = usePaymentStore((s) => s.loadTransactions);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
      if (stored) {
        const parsed = JSON.parse(stored) as Transaction[];
        loadTransactions(parsed);
      }
    } catch (error) {
      console.warn('Failed to load transactions from localStorage:', error);
    }
  }, [loadTransactions]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
    } catch (error) {
      console.warn('Failed to persist transactions to localStorage:', error);
    }
  }, [transactions]);

  const saveTransaction = useCallback(
    (transaction: Transaction) => {
      addTransaction(transaction);
    },
    [addTransaction]
  );

  const updateExistingTransaction = useCallback(
    (transactionId: string, updates: Partial<Transaction>) => {
      updateTransaction(transactionId, updates);
    },
    [updateTransaction]
  );

  return {
    transactions,
    saveTransaction,
    updateTransaction: updateExistingTransaction,
  };
}
