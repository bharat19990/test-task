import type { PaymentPayload, PaymentResponse } from '@/types/payment';
import { API_ENDPOINT } from '@/utils/constants';
import { createTimeoutController } from '@/utils/timeout';

export async function processPayment(payload: PaymentPayload): Promise<PaymentResponse> {
  const { controller, cleanup } = createTimeoutController();

  try {
    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }

    const data = (await response.json()) as PaymentResponse;
    return data;
  } finally {
    cleanup();
  }
}
