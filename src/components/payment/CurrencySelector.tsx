'use client';

import type { UseFormRegisterReturn, FieldError } from 'react-hook-form';
import ErrorMessage from '@/components/shared/ErrorMessage';
import { CURRENCY_OPTIONS } from '@/utils/constants';
import { ChevronDown } from 'lucide-react';

interface CurrencySelectorProps {
  register: UseFormRegisterReturn;
  error?: FieldError;
  disabled?: boolean;
}

export default function CurrencySelector({ register, error, disabled = false }: CurrencySelectorProps) {
  return (
    <div>
      <label
        htmlFor="currency"
        style={{
          display: 'block',
          fontSize: '0.8125rem',
          fontWeight: 500,
          color: '#cbd5e1',
          marginBottom: '0.5rem',
        }}
      >
        Currency
      </label>
      <div style={{ position: 'relative' }}>
        <select
          {...register}
          id="currency"
          disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={error ? 'currency-error' : undefined}
          className="form-select"
        >
          {CURRENCY_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.symbol} {option.value} — {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="h-4 w-4"
          style={{
            position: 'absolute',
            right: '1rem',
            top: '50%',
            transform: 'translateY(-50%)',
            color: '#64748b',
            pointerEvents: 'none',
          }}
        />
      </div>
      <ErrorMessage message={error?.message} id="currency-error" />
    </div>
  );
}
