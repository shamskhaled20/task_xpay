'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { Payment } from '../types';
import { generatePaymentId, generatePublicId } from '../id';
import { createPayment, updatePaymentStatus, getPaymentByPublicId } from '../db';

export async function createPaymentAction(formData: FormData) {
  const amount = parseInt(formData.get('amount') as string);
  const merchantOrderId = formData.get('merchantOrderId') as string;

  if (!amount || amount <= 0) {
    throw new Error('Amount must be greater than 0');
  }

  if (!merchantOrderId || merchantOrderId.trim() === '') {
    throw new Error('Merchant Order ID is required');
  }

  const now = new Date().toISOString();
  const payment: Payment = {
    id: generatePaymentId(),
    publicId: generatePublicId(),
    amount,
    currency: 'EGP',
    status: 'pending',
    merchantOrderId: merchantOrderId.trim(),
    createdAt: now,
    updatedAt: now,
  };

  const createdPayment = createPayment(payment);
  
  revalidatePath('/');
  redirect(`/payments/${createdPayment.id}`);
}

export async function markPaidAction(publicId: string) {
  const payment = getPaymentByPublicId(publicId);
  
  if (!payment) {
    throw new Error('Payment not found');
  }

  if (payment.status !== 'pending') {
    throw new Error('Payment is not in pending status');
  }

  updatePaymentStatus(payment.id, 'paid');
  
  revalidatePath('/');
  revalidatePath(`/payments/${payment.id}`);
  revalidatePath(`/pay/${publicId}`);
}

export async function markCanceledAction(publicId: string) {
  const payment = getPaymentByPublicId(publicId);
  
  if (!payment) {
    throw new Error('Payment not found');
  }

  if (payment.status !== 'pending') {
    throw new Error('Payment is not in pending status');
  }

  updatePaymentStatus(payment.id, 'canceled');
  
  revalidatePath('/');
  revalidatePath(`/payments/${payment.id}`);
  revalidatePath(`/pay/${publicId}`);
}
