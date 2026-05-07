'use client';

import type { UseFormRegisterReturn, FieldError } from 'react-hook-form';
import ErrorMessage from '@/components/shared/ErrorMessage';
import { formatCardNumber } from '@/utils/formatters';
import type { CardType } from '@/types/payment';
import { CreditCard } from 'lucide-react';

interface CardInputProps {
  nameRegister: UseFormRegisterReturn;
  numberRegister: UseFormRegisterReturn;
  expiryRegister: UseFormRegisterReturn;
  cvvRegister: UseFormRegisterReturn;
  nameError?: FieldError;
  numberError?: FieldError;
  expiryError?: FieldError;
  cvvError?: FieldError;
  cardType: CardType;
  onNumberChange: (formatted: string) => void;
  onExpiryChange: (formatted: string) => void;
  disabled?: boolean;
}

export default function CardInput({
  nameRegister,
  numberRegister,
  expiryRegister,
  cvvRegister,
  nameError,
  numberError,
  expiryError,
  cvvError,
  cardType,
  onNumberChange,
  onExpiryChange,
  disabled = false,
}: CardInputProps) {
  const maxCvvLength = cardType === 'amex' ? 4 : 3;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div>
        <label
          htmlFor="cardholderName"
          style={{
            display: 'block',
            fontSize: '0.8125rem',
            fontWeight: 500,
            color: '#cbd5e1',
            marginBottom: '0.5rem',
          }}
        >
          Cardholder Name
        </label>
        <input
          {...nameRegister}
          id="cardholderName"
          type="text"
          autoComplete="cc-name"
          placeholder="John Doe"
          disabled={disabled}
          aria-invalid={!!nameError}
          aria-describedby={nameError ? 'cardholderName-error' : undefined}
          className="form-input"
        />
        <ErrorMessage message={nameError?.message} id="cardholderName-error" />
      </div>

      <div>
        <label
          htmlFor="cardNumber"
          style={{
            display: 'block',
            fontSize: '0.8125rem',
            fontWeight: 500,
            color: '#cbd5e1',
            marginBottom: '0.5rem',
          }}
        >
          Card Number
        </label>
        <div style={{ position: 'relative' }}>
          <input
            {...numberRegister}
            id="cardNumber"
            type="text"
            inputMode="numeric"
            autoComplete="cc-number"
            placeholder="4242 4242 4242 4242"
            disabled={disabled}
            aria-invalid={!!numberError}
            aria-describedby={numberError ? 'cardNumber-error' : undefined}
            maxLength={cardType === 'amex' ? 17 : 19}
            onChange={(e) => {
              const formatted = formatCardNumber(e.target.value, cardType);
              onNumberChange(formatted);
            }}
            className="form-input"
            style={{ paddingRight: '3rem', fontFamily: 'monospace', letterSpacing: '0.1em' }}
          />
          <CreditCard
            className="h-5 w-5"
            style={{
              position: 'absolute',
              right: '1rem',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#64748b',
            }}
          />
        </div>
        <ErrorMessage message={numberError?.message} id="cardNumber-error" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="expiryDate"
            style={{
              display: 'block',
              fontSize: '0.8125rem',
              fontWeight: 500,
              color: '#cbd5e1',
              marginBottom: '0.5rem',
            }}
          >
            Expiry Date
          </label>
          <input
            {...expiryRegister}
            id="expiryDate"
            type="text"
            inputMode="numeric"
            autoComplete="cc-exp"
            placeholder="MM/YY"
            disabled={disabled}
            maxLength={5}
            aria-invalid={!!expiryError}
            aria-describedby={expiryError ? 'expiryDate-error' : undefined}
            onChange={(e) => {
              const value = e.target.value;
              const cleaned = value.replace(/\D/g, '');
              const truncated = cleaned.slice(0, 4);
              let formatted = truncated;
              if (truncated.length >= 3) {
                formatted = `${truncated.slice(0, 2)}/${truncated.slice(2)}`;
              }
              onExpiryChange(formatted);
            }}
            className="form-input"
            style={{ fontFamily: 'monospace' }}
          />
          <ErrorMessage message={expiryError?.message} id="expiryDate-error" />
        </div>

        <div>
          <label
            htmlFor="cvv"
            style={{
              display: 'block',
              fontSize: '0.8125rem',
              fontWeight: 500,
              color: '#cbd5e1',
              marginBottom: '0.5rem',
            }}
          >
            CVV
          </label>
          <input
            {...cvvRegister}
            id="cvv"
            type="password"
            inputMode="numeric"
            autoComplete="cc-csc"
            placeholder={cardType === 'amex' ? '••••' : '•••'}
            disabled={disabled}
            maxLength={maxCvvLength}
            aria-invalid={!!cvvError}
            aria-describedby={cvvError ? 'cvv-error' : undefined}
            className="form-input"
            style={{ fontFamily: 'monospace' }}
          />
          <ErrorMessage message={cvvError?.message} id="cvv-error" />
        </div>
      </div>
    </div>
  );
}
