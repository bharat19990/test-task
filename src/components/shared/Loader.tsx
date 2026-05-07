'use client';

import { motion } from 'framer-motion';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
}

const sizeMap = {
  sm: { width: '20px', height: '20px' },
  md: { width: '32px', height: '32px' },
  lg: { width: '48px', height: '48px' },
};

export default function Loader({ size = 'md', text }: LoaderProps) {
  const dim = sizeMap[size];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.75rem',
      }}
    >
      <motion.div
        style={{
          ...dim,
          borderRadius: '50%',
          border: '2px solid rgba(51,65,85,0.5)',
          borderTopColor: '#6366f1',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
      />
      {text && (
        <motion.p
          style={{ fontSize: '0.875rem', color: '#94a3b8' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {text}
        </motion.p>
      )}
    </div>
  );
}
