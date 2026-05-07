'use client';

import { motion } from 'framer-motion';
import type { CardType } from '@/types/payment';
import { getCardTypeName } from '@/utils/cardUtils';
import { CreditCard, Wifi } from 'lucide-react';

interface CardPreviewProps {
  cardNumber: string;
  cardholderName: string;
  expiryDate: string;
  cardType: CardType;
}

const gradientMap: Record<CardType, string> = {
  visa: 'linear-gradient(135deg, #3b82f6, #4f46e5, #6366f1)',
  mastercard: 'linear-gradient(135deg, #f97316, #ef4444, #ec4899)',
  amex: 'linear-gradient(135deg, #10b981, #14b8a6, #06b6d4)',
  unknown: 'linear-gradient(135deg, #475569, #334155, #475569)',
};

export default function CardPreview({
  cardNumber,
  cardholderName,
  expiryDate,
  cardType,
}: CardPreviewProps) {
  const gradient = gradientMap[cardType];
  const typeName = getCardTypeName(cardType);

  const displayNumber = cardNumber || '•••• •••• •••• ••••';
  const displayName = cardholderName || 'YOUR NAME';
  const displayExpiry = expiryDate || 'MM/YY';

  return (
    <motion.div
      className="perspective-1000"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '400px',
          margin: '0 auto',
          aspectRatio: '1.586 / 1',
          borderRadius: '1rem',
          background: gradient,
          padding: '1.5rem',
          overflow: 'hidden',
          boxShadow: '0 20px 40px -10px rgba(0,0,0,0.5), 0 8px 16px -6px rgba(0,0,0,0.3)',
        }}
        whileHover={{ rotateY: 4, rotateX: -2, scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(255,255,255,0.06)',
          }}
        />

        <div
          style={{
            position: 'absolute',
            top: '-40px',
            right: '-40px',
            width: '160px',
            height: '160px',
            background: 'rgba(255,255,255,0.1)',
            borderRadius: '50%',
            filter: 'blur(30px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-30px',
            left: '-30px',
            width: '120px',
            height: '120px',
            background: 'rgba(255,255,255,0.08)',
            borderRadius: '50%',
            filter: 'blur(25px)',
          }}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 10,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            height: '100%',
          }}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div
                style={{
                  width: '44px',
                  height: '30px',
                  borderRadius: '6px',
                  background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.1)',
                }}
              >
                <div
                  style={{
                    width: '30px',
                    height: '20px',
                    borderRadius: '3px',
                    border: '1px solid rgba(180,130,50,0.4)',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gridTemplateRows: 'repeat(2, 1fr)',
                    gap: '1px',
                    padding: '2px',
                  }}
                >
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      style={{
                        background: 'rgba(180,130,50,0.3)',
                        borderRadius: '1px',
                      }}
                    />
                  ))}
                </div>
              </div>
              <Wifi
                className="h-5 w-5"
                style={{ color: 'rgba(255,255,255,0.65)', transform: 'rotate(90deg)' }}
              />
            </div>

            {typeName && (
              <motion.div
                key={cardType}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'rgba(255,255,255,0.15)',
                  backdropFilter: 'blur(8px)',
                  padding: '4px 12px',
                  borderRadius: '999px',
                }}
              >
                <CreditCard className="h-3.5 w-3.5" style={{ color: 'rgba(255,255,255,0.9)' }} />
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    color: 'rgba(255,255,255,0.9)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                  }}
                >
                  {typeName}
                </span>
              </motion.div>
            )}
          </div>

          <div style={{ marginTop: 'auto', marginBottom: '4px' }}>
            <motion.p
              style={{
                fontSize: '1.25rem',
                fontFamily: 'monospace',
                color: 'white',
                letterSpacing: '0.18em',
                textShadow: '0 1px 2px rgba(0,0,0,0.3)',
              }}
              key={displayNumber}
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.15 }}
            >
              {displayNumber}
            </motion.p>
          </div>

          <div className="flex items-end justify-between" style={{ marginTop: '8px' }}>
            <div>
              <p
                style={{
                  fontSize: '9px',
                  color: 'rgba(255,255,255,0.45)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: '2px',
                }}
              >
                Card Holder
              </p>
              <motion.p
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  color: 'rgba(255,255,255,0.9)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  maxWidth: '200px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
                key={displayName}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.15 }}
              >
                {displayName}
              </motion.p>
            </div>

            <div style={{ textAlign: 'right' }}>
              <p
                style={{
                  fontSize: '9px',
                  color: 'rgba(255,255,255,0.45)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  marginBottom: '2px',
                }}
              >
                Expires
              </p>
              <motion.p
                style={{
                  fontSize: '0.85rem',
                  fontFamily: 'monospace',
                  color: 'rgba(255,255,255,0.9)',
                  letterSpacing: '0.08em',
                }}
                key={displayExpiry}
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.15 }}
              >
                {displayExpiry}
              </motion.p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
