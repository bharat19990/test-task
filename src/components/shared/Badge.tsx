'use client';

import type { PaymentStatus } from '@/types/payment';

interface BadgeProps {
  status: PaymentStatus;
}

const statusConfig: Record<
  PaymentStatus,
  { bg: string; text: string; border: string; dot: string; label: string }
> = {
  idle: {
    bg: 'rgba(51,65,85,0.4)',
    text: '#94a3b8',
    border: 'rgba(100,116,139,0.3)',
    dot: '#94a3b8',
    label: 'Pending',
  },
  processing: {
    bg: 'rgba(245,158,11,0.1)',
    text: '#fbbf24',
    border: 'rgba(245,158,11,0.25)',
    dot: '#fbbf24',
    label: 'Processing',
  },
  success: {
    bg: 'rgba(16,185,129,0.1)',
    text: '#34d399',
    border: 'rgba(16,185,129,0.25)',
    dot: '#34d399',
    label: 'Success',
  },
  failed: {
    bg: 'rgba(239,68,68,0.1)',
    text: '#f87171',
    border: 'rgba(239,68,68,0.25)',
    dot: '#f87171',
    label: 'Failed',
  },
  timeout: {
    bg: 'rgba(249,115,22,0.1)',
    text: '#fb923c',
    border: 'rgba(249,115,22,0.25)',
    dot: '#fb923c',
    label: 'Timed Out',
  },
};

export default function Badge({ status }: BadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '0.125rem 0.625rem',
        borderRadius: '999px',
        fontSize: '0.75rem',
        fontWeight: 500,
        background: config.bg,
        color: config.text,
        border: `1px solid ${config.border}`,
        whiteSpace: 'nowrap',
      }}
    >
      <span
        style={{
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: config.dot,
          marginRight: '6px',
          ...(status === 'processing' ? { animation: 'pulse 2s ease-in-out infinite' } : {}),
        }}
      />
      {config.label}
    </span>
  );
}
