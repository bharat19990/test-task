'use client';

import type { UseFormRegisterReturn, FieldError } from 'react-hook-form';
import ErrorMessage from '@/components/shared/ErrorMessage';
import type { Currency } from '@/types/payment';
import { getCurrencySymbol } from '@/utils/formatters';

interface AmountInputProps {
  register: UseFormRegisterReturn;
  error?: FieldError;
  currency: Currency;
  disabled?: boolean;
}

export default function AmountInput({
  register,
  error,
  currency,
  disabled = false,
}: AmountInputProps) {
  const symbol = getCurrencySymbol(currency);

  return (
    <div>
      <label
        htmlFor="amount"
        style={{
          display: 'block',
          fontSize: '0.8125rem',
          fontWeight: 500,
          color: '#cbd5e1',
          marginBottom: '0.5rem',
        }}
      >
        Amount
      </label>
      <div style={{ position: 'relative' }}>
        <span
          style={{
            position: 'absolute',
            left: '1rem',
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#94a3b8',
            fontWeight: 500,
            fontSize: '0.9rem',
          }}
        >
          {symbol}
        </span>
        <input
          {...register}
          id="amount"
          type="text"
          inputMode="decimal"
          placeholder="0.00"
          disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={error ? 'amount-error' : undefined}
          className="form-input"
          style={{
            paddingLeft: '2.5rem',
            fontFamily: 'monospace',
            fontSize: '1rem',
          }}
        />
      </div>
      <ErrorMessage message={error?.message} id="amount-error" />
    </div>
  );
}
