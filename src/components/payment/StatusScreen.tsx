'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import type { PaymentStatus } from '@/types/payment';
import { CheckCircle2, XCircle, Clock, Loader2, ArrowLeft } from 'lucide-react';
import Loader from '@/components/shared/Loader';

interface StatusScreenProps {
  status: PaymentStatus;
  failureReason: string | null;
  retryAttempt: number;
  maxAttempts: number;
  canRetry: boolean;
  onRetry: () => void;
  onNewPayment: () => void;
  transactionId: string | null;
}

export default function StatusScreen({
  status,
  failureReason,
  retryAttempt,
  maxAttempts,
  canRetry,
  onRetry,
  onNewPayment,
  transactionId,
}: StatusScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    containerRef.current?.focus();
  }, [status]);

  if (status === 'processing') {
    return (
      <motion.div
        ref={containerRef}
        tabIndex={-1}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '4rem 1.5rem',
          outline: 'none',
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Loader size="lg" />
        <motion.p
          style={{ marginTop: '1.5rem', fontSize: '1.125rem', fontWeight: 500, color: '#ffffff' }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Processing your payment...
        </motion.p>
        <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: '#94a3b8' }}>
          Attempt {retryAttempt} of {maxAttempts}
        </p>
        {transactionId && (
          <p
            style={{
              marginTop: '1rem',
              fontSize: '0.75rem',
              color: '#64748b',
              fontFamily: 'monospace',
            }}
          >
            ID: {transactionId.slice(0, 8)}...
          </p>
        )}

        <div
          style={{
            width: '100%',
            maxWidth: '280px',
            marginTop: '2rem',
            height: '3px',
            background: 'rgba(51,65,85,0.5)',
            borderRadius: '999px',
            overflow: 'hidden',
          }}
        >
          <motion.div
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, #6366f1, #8b5cf6)',
              borderRadius: '999px',
            }}
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 3, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    );
  }

  if (status === 'success') {
    return (
      <motion.div
        ref={containerRef}
        tabIndex={-1}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '4rem 1.5rem',
          outline: 'none',
        }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.1 }}
        >
          <div
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'rgba(16,185,129,0.1)',
              border: '1px solid rgba(16,185,129,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.5rem',
            }}
          >
            <CheckCircle2 className="h-10 w-10" style={{ color: '#34d399' }} />
          </div>
        </motion.div>

        <motion.h3
          style={{ fontSize: '1.5rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.5rem' }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Payment Successful!
        </motion.h3>

        <motion.p
          style={{ color: '#94a3b8', textAlign: 'center', maxWidth: '24rem' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Your transaction has been processed successfully.
        </motion.p>

        {transactionId && (
          <motion.p
            style={{
              marginTop: '0.75rem',
              fontSize: '0.75rem',
              color: '#64748b',
              fontFamily: 'monospace',
              background: 'rgba(26,35,64,0.6)',
              padding: '0.375rem 0.75rem',
              borderRadius: '0.5rem',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Transaction: {transactionId}
          </motion.p>
        )}

        <motion.button
          onClick={onNewPayment}
          style={{
            marginTop: '2rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.75rem 1.5rem',
            background: 'rgba(16,185,129,0.1)',
            border: '1px solid rgba(16,185,129,0.2)',
            color: '#34d399',
            borderRadius: '0.75rem',
            cursor: 'pointer',
            fontWeight: 500,
            fontSize: '0.875rem',
            transition: 'background 0.2s',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <ArrowLeft className="h-4 w-4" />
          Make Another Payment
        </motion.button>
      </motion.div>
    );
  }

  if (status === 'failed' || status === 'timeout') {
    const isTimeout = status === 'timeout';
    const Icon = isTimeout ? Clock : XCircle;
    const iconColor = isTimeout ? '#fb923c' : '#f87171';
    const bgColor = isTimeout ? 'rgba(249,115,22,0.1)' : 'rgba(239,68,68,0.1)';
    const borderColor = isTimeout ? 'rgba(249,115,22,0.2)' : 'rgba(239,68,68,0.2)';
    const title = isTimeout ? 'Payment Timed Out' : 'Payment Failed';
    const description = isTimeout
      ? 'The payment request took too long to process.'
      : failureReason ?? 'An error occurred while processing your payment.';

    return (
      <motion.div
        ref={containerRef}
        tabIndex={-1}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '4rem 1.5rem',
          outline: 'none',
        }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.1 }}
        >
          <div
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: bgColor,
              border: `1px solid ${borderColor}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.5rem',
            }}
          >
            <Icon className="h-10 w-10" style={{ color: iconColor }} />
          </div>
        </motion.div>

        <motion.h3
          style={{ fontSize: '1.5rem', fontWeight: 700, color: '#ffffff', marginBottom: '0.5rem' }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {title}
        </motion.h3>

        <motion.p
          style={{ color: '#94a3b8', textAlign: 'center', maxWidth: '24rem' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {description}
        </motion.p>

        <motion.div
          style={{
            marginTop: '2rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.75rem',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>
            Attempt {retryAttempt} of {maxAttempts}
          </p>

          {canRetry ? (
            <motion.button
              onClick={onRetry}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1.5rem',
                background: 'rgba(99,102,241,0.1)',
                border: '1px solid rgba(99,102,241,0.2)',
                color: '#818cf8',
                borderRadius: '0.75rem',
                cursor: 'pointer',
                fontWeight: 500,
                fontSize: '0.875rem',
                transition: 'background 0.2s',
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Loader2 className="h-4 w-4" />
              Retry Payment
            </motion.button>
          ) : (
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '0.875rem', color: '#f87171', marginBottom: '0.75rem' }}>
                Maximum retry attempts reached.
              </p>
              <motion.button
                onClick={onNewPayment}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem 1.5rem',
                  background: 'rgba(51,65,85,0.5)',
                  border: '1px solid rgba(100,116,139,0.2)',
                  color: '#cbd5e1',
                  borderRadius: '0.75rem',
                  cursor: 'pointer',
                  fontWeight: 500,
                  fontSize: '0.875rem',
                  transition: 'background 0.2s',
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <ArrowLeft className="h-4 w-4" />
                Start New Payment
              </motion.button>
            </div>
          )}
        </motion.div>

        {transactionId && (
          <motion.p
            style={{
              marginTop: '1.5rem',
              fontSize: '0.75rem',
              color: '#64748b',
              fontFamily: 'monospace',
              background: 'rgba(26,35,64,0.6)',
              padding: '0.375rem 0.75rem',
              borderRadius: '0.5rem',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Transaction: {transactionId}
          </motion.p>
        )}
      </motion.div>
    );
  }

  return null;
}
