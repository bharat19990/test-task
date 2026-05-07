'use client';

import { motion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';

interface RetrySectionProps {
  currentAttempt: number;
  maxAttempts: number;
  canRetry: boolean;
  onRetry: () => void;
  isProcessing: boolean;
}

export default function RetrySection({
  currentAttempt,
  maxAttempts,
  canRetry,
  onRetry,
  isProcessing,
}: RetrySectionProps) {
  if (currentAttempt === 0) return null;

  return (
    <motion.div
      className="flex items-center justify-between p-4 bg-slate-800/30 border border-slate-700/30 rounded-xl"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div>
        <p className="text-sm text-slate-300 font-medium">
          Attempt {currentAttempt} of {maxAttempts}
        </p>
        {!canRetry && (
          <p className="text-xs text-red-400 mt-0.5">Maximum attempts reached</p>
        )}
      </div>

      {canRetry && (
        <button
          onClick={onRetry}
          disabled={isProcessing}
          className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-lg hover:bg-indigo-500/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Retry
        </button>
      )}
    </motion.div>
  );
}
