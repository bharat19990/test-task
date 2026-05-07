'use client';

import { motion } from 'framer-motion';
import { Loader2, Lock } from 'lucide-react';

interface SubmitButtonProps {
  isValid: boolean;
  isProcessing: boolean;
  onClick?: () => void;
}

export default function SubmitButton({ isValid, isProcessing, onClick }: SubmitButtonProps) {
  const isEnabled = isValid && !isProcessing;

  return (
    <motion.button
      type="submit"
      disabled={!isEnabled}
      onClick={onClick}
      whileHover={isEnabled ? { scale: 1.01 } : {}}
      whileTap={isEnabled ? { scale: 0.99 } : {}}
      style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.625rem',
        padding: '0.875rem 1.5rem',
        borderRadius: '0.75rem',
        fontSize: '0.9375rem',
        fontWeight: 600,
        border: 'none',
        cursor: isEnabled ? 'pointer' : 'not-allowed',
        transition: 'all 0.2s ease',
        ...(isEnabled
          ? {
              background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
              color: '#ffffff',
              boxShadow: '0 4px 14px rgba(79,70,229,0.35)',
            }
          : {
              background: 'rgba(51,65,85,0.5)',
              color: '#64748b',
            }),
      }}
    >
      {isProcessing ? (
        <>
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Processing...</span>
        </>
      ) : (
        <>
          <Lock className="h-4 w-4" />
          <span>Pay Securely</span>
        </>
      )}
    </motion.button>
  );
}
