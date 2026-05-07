'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { usePaymentForm } from '@/hooks/usePaymentForm';
import { usePayment } from '@/hooks/usePayment';
import CardPreview from './CardPreview';
import CardInput from './CardInput';
import CurrencySelector from './CurrencySelector';
import AmountInput from './AmountInput';
import SubmitButton from './SubmitButton';
import StatusScreen from './StatusScreen';
import type { PaymentSchemaType } from '@/schemas/paymentSchema';
import { Shield } from 'lucide-react';

export default function PaymentForm() {
  const { form, cardType, resetForm } = usePaymentForm();
  const {
    status,
    currentTransactionId,
    retryState,
    failureReason,
    submitPayment,
    retryPayment,
    newPayment,
  } = usePayment();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isValid },
  } = form;

  const watchedValues = watch();
  const isProcessing = status === 'processing';
  const showForm = status === 'idle';

  const onSubmit = (data: PaymentSchemaType) => {
    submitPayment(data);
  };

  const handleNewPayment = () => {
    newPayment();
    resetForm();
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      <div style={{ marginBottom: '2rem' }}>
        <CardPreview
          cardNumber={watchedValues.cardNumber}
          cardholderName={watchedValues.cardholderName}
          expiryDate={watchedValues.expiryDate}
          cardType={cardType}
        />
      </div>

      <motion.div className="card-container overflow-hidden" layout>
        <AnimatePresence mode="wait">
          {showForm ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div
                style={{
                  padding: '1.5rem 1.75rem 1.25rem',
                  borderBottom: '1px solid rgba(100,116,139,0.12)',
                }}
              >
                <h2 className="text-xl font-semibold text-white">Payment Details</h2>
                <p className="text-sm mt-1.5" style={{ color: '#94a3b8' }}>
                  Enter your card information to proceed
                </p>
              </div>

              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                style={{ padding: '1.5rem 1.75rem 1.75rem' }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <CardInput
                    nameRegister={register('cardholderName')}
                    numberRegister={register('cardNumber')}
                    expiryRegister={register('expiryDate')}
                    cvvRegister={register('cvv')}
                    nameError={errors.cardholderName}
                    numberError={errors.cardNumber}
                    expiryError={errors.expiryDate}
                    cvvError={errors.cvv}
                    cardType={cardType}
                    onNumberChange={(val) => setValue('cardNumber', val, { shouldValidate: true })}
                    onExpiryChange={(val) => setValue('expiryDate', val, { shouldValidate: true })}
                    disabled={isProcessing}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <CurrencySelector
                      register={register('currency')}
                      error={errors.currency}
                      disabled={isProcessing}
                    />
                    <AmountInput
                      register={register('amount')}
                      error={errors.amount}
                      currency={watchedValues.currency}
                      disabled={isProcessing}
                    />
                  </div>

                  <div style={{ paddingTop: '0.5rem' }}>
                    <SubmitButton isValid={isValid} isProcessing={isProcessing} />
                  </div>

                  <div
                    className="flex items-center justify-center gap-1.5"
                    style={{ paddingTop: '0.25rem' }}
                  >
                    <Shield className="h-3.5 w-3.5" style={{ color: '#64748b' }} />
                    <p className="text-xs" style={{ color: '#64748b' }}>
                      Secured with 256-bit encryption
                    </p>
                  </div>
                </div>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="status"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <StatusScreen
                status={status}
                failureReason={failureReason}
                retryAttempt={retryState.currentAttempt}
                maxAttempts={retryState.maxAttempts}
                canRetry={retryState.canRetry}
                onRetry={retryPayment}
                onNewPayment={handleNewPayment}
                transactionId={currentTransactionId}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
