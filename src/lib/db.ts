import { Payment } from './types';

// In-memory storage for payments
let payments: Payment[] = [];

export function getAllPayments(): Payment[] {
  return [...payments];
}

export function getPaymentById(id: string): Payment | null {
  return payments.find(p => p.id === id) || null;
}

export function getPaymentByPublicId(publicId: string): Payment | null {
  return payments.find(p => p.publicId === publicId) || null;
}

export function searchPayments(query: string): Payment[] {
  if (!query.trim()) return getAllPayments();
  
  return payments.filter(payment => 
    payment.merchantOrderId.toLowerCase().includes(query.toLowerCase()) ||
    payment.id.toLowerCase().includes(query.toLowerCase())
  );
}

export function filterPaymentsByStatus(status: string): Payment[] {
  if (status === 'all') return getAllPayments();
  return payments.filter(payment => payment.status === status);
}

export function createPayment(payment: Payment): Payment {
  payments.push(payment);
  return payment;
}

export function updatePaymentStatus(id: string, status: 'paid' | 'canceled'): Payment | null {
  const payment = payments.find(p => p.id === id);
  if (!payment) return null;
  
  payment.status = status;
  payment.updatedAt = new Date().toISOString();
  
  return payment;
}

// Initialize with some sample data for development
if (payments.length === 0) {
  const samplePayments: Payment[] = [
    {
      id: 'pay_1234567890_abc123',
      publicId: 'sample123payment',
      amount: 2500,
      currency: 'EGP',
      status: 'pending',
      merchantOrderId: 'ORDER-001',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      updatedAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: 'pay_1234567891_def456',
      publicId: 'sample456payment',
      amount: 1500,
      currency: 'EGP',
      status: 'paid',
      merchantOrderId: 'ORDER-002',
      createdAt: new Date(Date.now() - 172800000).toISOString(),
      updatedAt: new Date(Date.now() - 172800000).toISOString(),
    },
    {
      id: 'pay_1234567892_ghi789',
      publicId: 'sample789payment',
      amount: 3500,
      currency: 'EGP',
      status: 'canceled',
      merchantOrderId: 'ORDER-003',
      createdAt: new Date(Date.now() - 259200000).toISOString(),
      updatedAt: new Date(Date.now() - 259200000).toISOString(),
    },
  ];
  
  payments = samplePayments;
}
