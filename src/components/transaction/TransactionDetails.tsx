'use client';

import type { Transaction } from '@/types/payment';
import Badge from '@/components/shared/Badge';
import { formatAmount, formatTimestamp } from '@/utils/formatters';
import { getCardTypeName } from '@/utils/cardUtils';
import {
  CreditCard,
  Calendar,
  Hash,
  RefreshCw,
  AlertCircle,
  DollarSign,
  User,
} from 'lucide-react';

interface TransactionDetailsProps {
  transaction: Transaction;
}

function DetailRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0.75rem 0',
      }}
    >
      <div
        className="flex items-center gap-2"
        style={{ fontSize: '0.875rem', color: '#94a3b8' }}
      >
        {icon}
        <span>{label}</span>
      </div>
      <div>{children}</div>
    </div>
  );
}

export default function TransactionDetails({ transaction }: TransactionDetailsProps) {
  return (
    <div>
      <DetailRow icon={null} label="Status">
        <Badge status={transaction.status} />
      </DetailRow>

      <DetailRow icon={<DollarSign className="h-4 w-4" />} label="Amount">
        <span style={{ fontSize: '1.125rem', fontWeight: 600, color: '#ffffff' }}>
          {formatAmount(transaction.amount, transaction.currency)}
        </span>
      </DetailRow>

      <div style={{ height: '1px', background: 'rgba(100,116,139,0.15)', margin: '0.25rem 0' }} />

      <DetailRow icon={<CreditCard className="h-4 w-4" />} label="Card">
        <span style={{ fontSize: '0.875rem', color: '#ffffff' }}>
          {getCardTypeName(transaction.cardType)} ••••{transaction.lastFourDigits}
        </span>
      </DetailRow>

      <DetailRow icon={<User className="h-4 w-4" />} label="Cardholder">
        <span style={{ fontSize: '0.875rem', color: '#ffffff' }}>
          {transaction.cardholderName}
        </span>
      </DetailRow>

      <DetailRow icon={<Hash className="h-4 w-4" />} label="Transaction ID">
        <span
          style={{
            fontSize: '0.75rem',
            color: '#cbd5e1',
            fontFamily: 'monospace',
            background: 'rgba(26,35,64,0.6)',
            padding: '0.25rem 0.5rem',
            borderRadius: '0.25rem',
          }}
        >
          {transaction.transactionId.slice(0, 12)}...
        </span>
      </DetailRow>

      <DetailRow icon={<Calendar className="h-4 w-4" />} label="Date">
        <span style={{ fontSize: '0.875rem', color: '#ffffff' }}>
          {formatTimestamp(transaction.timestamp)}
        </span>
      </DetailRow>

      <DetailRow icon={<RefreshCw className="h-4 w-4" />} label="Attempts">
        <span style={{ fontSize: '0.875rem', color: '#ffffff' }}>
          {transaction.attempts}
        </span>
      </DetailRow>

      {transaction.failureReason && (
        <div
          style={{
            marginTop: '0.75rem',
            padding: '0.75rem 1rem',
            background: 'rgba(239,68,68,0.06)',
            border: '1px solid rgba(239,68,68,0.15)',
            borderRadius: '0.5rem',
          }}
        >
          <div className="flex items-center gap-2" style={{ fontSize: '0.875rem', color: '#f87171' }}>
            <AlertCircle className="h-4 w-4" style={{ flexShrink: 0 }} />
            <span>{transaction.failureReason}</span>
          </div>
        </div>
      )}
    </div>
  );
}
