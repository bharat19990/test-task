import { NextResponse } from 'next/server';

interface PaymentRequestBody {
  transactionId: string;
  cardholderName: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  amount: number;
  currency: string;
}

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const body = (await request.json()) as PaymentRequestBody;

    if (!body.transactionId || !body.amount || !body.cardNumber) {
      return NextResponse.json(
        { status: 'failed', reason: 'Invalid request payload', transactionId: body.transactionId ?? '' },
        { status: 400 }
      );
    }

    const random = Math.random();

    if (random < 0.15) {
      await new Promise((resolve) => setTimeout(resolve, 8000));
      return NextResponse.json({
        status: 'success',
        transactionId: body.transactionId,
      });
    }

    if (random < 0.40) {
      const reasons = [
        'Insufficient funds',
        'Card declined by issuer',
        'Transaction limit exceeded',
        'Suspected fraud detected',
      ];
      const reason = reasons[Math.floor(Math.random() * reasons.length)];

      await new Promise((resolve) => setTimeout(resolve, 500));

      return NextResponse.json({
        status: 'failed',
        reason,
        transactionId: body.transactionId,
      });
    }

    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json({
      status: 'success',
      transactionId: body.transactionId,
    });
  } catch {
    return NextResponse.json(
      { status: 'failed', reason: 'Internal server error', transactionId: '' },
      { status: 500 }
    );
  }
}
