'use client';

import { motion } from 'framer-motion';
import type { Transaction } from '@/types/payment';
import Badge from '@/components/shared/Badge';
import { formatAmount, formatTimestamp } from '@/utils/formatters';
import { getCardTypeName } from '@/utils/cardUtils';
import { CreditCard, ChevronRight } from 'lucide-react';

interface TransactionCardProps {
  transaction: Transaction;
  onClick: () => void;
  index: number;
}

export default function TransactionCard({ transaction, onClick, index }: TransactionCardProps) {
  return (
    <motion.button
      onClick={onClick}
      className="txn-card"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ x: 2 }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3" style={{ minWidth: 0 }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '0.5rem',
              background: 'rgba(51,65,85,0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <CreditCard className="h-5 w-5" style={{ color: '#94a3b8' }} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div className="flex items-center gap-2" style={{ flexWrap: 'wrap' }}>
              <p
                style={{
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  color: '#ffffff',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {getCardTypeName(transaction.cardType) || 'Card'} ••••{transaction.lastFourDigits}
              </p>
              <Badge status={transaction.status} />
            </div>
            <p style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '2px' }}>
              {formatTimestamp(transaction.timestamp)}
            </p>
          </div>
        </div>

        <div
          className="flex items-center gap-2"
          style={{ flexShrink: 0, marginLeft: '0.75rem' }}
        >
          <p style={{ fontSize: '0.875rem', fontWeight: 600, color: '#ffffff' }}>
            {formatAmount(transaction.amount, transaction.currency)}
          </p>
          <ChevronRight className="h-4 w-4" style={{ color: '#64748b' }} />
        </div>
      </div>
    </motion.button>
  );
}
