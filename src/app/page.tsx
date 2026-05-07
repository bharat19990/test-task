'use client';

import PaymentForm from '@/components/payment/PaymentForm';
import TransactionHistory from '@/components/transaction/TransactionHistory';
import { motion } from 'framer-motion';
import { Zap, Shield, Globe } from 'lucide-react';

export default function HomePage() {
  return (
    <main className="min-h-screen pb-16">
      <header
        className="sticky top-0 z-40"
        style={{
          borderBottom: '1px solid rgba(100,116,139,0.15)',
          background: 'rgba(8,12,22,0.85)',
          backdropFilter: 'blur(16px)',
        }}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                boxShadow: '0 4px 12px rgba(99,102,241,0.3)',
              }}
            >
              <Zap className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">
              Secure<span style={{ color: '#818cf8' }}>Pay</span>
            </h1>
          </div>

          <div className="hidden sm:flex items-center gap-5 text-xs" style={{ color: '#64748b' }}>
            <div className="flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5" />
              <span>256-bit SSL</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5" />
              <span>PCI DSS Compliant</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 sm:px-8 pt-10 sm:pt-14">
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
            Fast & Secure{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #818cf8, #a78bfa)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Payments
            </span>
          </h2>
          <p className="max-w-lg mx-auto text-sm sm:text-base" style={{ color: '#94a3b8' }}>
            Experience seamless transactions with our modern payment gateway. Quick, secure, and
            reliable.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 items-start">
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <PaymentForm />
          </motion.div>

          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="card-container p-6 sticky top-24">
              <TransactionHistory />
            </div>
          </motion.div>
        </div>
      </div>

      <footer className="mt-20" style={{ borderTop: '1px solid rgba(100,116,139,0.1)' }}>
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-8 text-center">
          <p className="text-xs" style={{ color: '#475569' }}>
            This is a simulated payment gateway for demonstration purposes only. No real
            transactions are processed.
          </p>
        </div>
      </footer>
    </main>
  );
}
