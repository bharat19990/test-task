'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTransactions } from '@/hooks/useTransactions';
import type { Transaction } from '@/types/payment';
import TransactionCard from './TransactionCard';
import TransactionDetails from './TransactionDetails';
import Modal from '@/components/shared/Modal';
import { History, ReceiptText } from 'lucide-react';

export default function TransactionHistory() {
  const { transactions } = useTransactions();
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);

  return (
    <>
      <div className="w-full">
        <div className="flex items-center gap-3" style={{ marginBottom: '1.25rem' }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '0.5rem',
              background: 'rgba(99,102,241,0.1)',
              border: '1px solid rgba(99,102,241,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <History className="h-4 w-4" style={{ color: '#818cf8' }} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.125rem', fontWeight: 600, color: '#ffffff' }}>
              Transaction History
            </h2>
            <p style={{ fontSize: '0.75rem', color: '#64748b' }}>
              {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <AnimatePresence>
            {transactions.length === 0 ? (
              <motion.div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '3rem 1rem',
                  textAlign: 'center',
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <ReceiptText className="h-12 w-12" style={{ color: '#334155', marginBottom: '0.75rem' }} />
                <p style={{ fontSize: '0.875rem', color: '#64748b' }}>No transactions yet</p>
                <p style={{ fontSize: '0.75rem', color: '#475569', marginTop: '0.25rem' }}>
                  Your payment history will appear here
                </p>
              </motion.div>
            ) : (
              transactions.map((transaction, index) => (
                <TransactionCard
                  key={transaction.transactionId}
                  transaction={transaction}
                  onClick={() => setSelectedTransaction(transaction)}
                  index={index}
                />
              ))
            )}
          </AnimatePresence>
        </div>
      </div>

      <Modal
        isOpen={!!selectedTransaction}
        onClose={() => setSelectedTransaction(null)}
        title="Transaction Details"
      >
        {selectedTransaction && (
          <TransactionDetails transaction={selectedTransaction} />
        )}
      </Modal>
    </>
  );
}
