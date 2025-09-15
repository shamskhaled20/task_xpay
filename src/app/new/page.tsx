import Link from 'next/link';
import { createPaymentAction } from '@/lib/actions/payments';

export default function NewPaymentPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/" 
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            ← Back to Payments
          </Link>
          <h1 className="mt-4 text-3xl font-bold text-gray-900">Create New Payment</h1>
          <p className="mt-2 text-gray-600">Create a new payment and get a payment link</p>
        </div>

        {/* Form */}
        <div className="bg-white shadow rounded-lg">
          <form action={createPaymentAction} className="px-4 py-5 sm:p-6 space-y-6">
            <div>
              <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
                Amount (in piasters)
              </label>
              <div className="relative rounded-md shadow-sm">
                <input
                  type="number"
                  id="amount"
                  name="amount"
                  min="1"
                  step="1"
                  required
                  placeholder="2500"
                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm pr-12"
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <span className="text-gray-500 sm:text-sm">piasters</span>
                </div>
              </div>
              <p className="mt-1 text-sm text-gray-500">
                Enter amount in piasters (e.g., 2500 = 25.00 EGP)
              </p>
            </div>

            <div>
              <label htmlFor="merchantOrderId" className="block text-sm font-medium text-gray-700 mb-2">
                Your Order ID
              </label>
              <input
                type="text"
                id="merchantOrderId"
                name="merchantOrderId"
                required
                placeholder="ORDER-001"
                className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
              <p className="mt-1 text-sm text-gray-500">
                This is your internal order reference
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-blue-800">
                    Payment Details
                  </h3>
                  <div className="mt-2 text-sm text-blue-700">
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Currency will be set to EGP automatically</li>
                      <li>Payment will be created with pending status</li>
                      <li>A public payment link will be generated</li>
                      <li>You will be redirected to the payment details page</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3">
              <Link
                href="/"
                className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Cancel
              </Link>
              <button
                type="submit"
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Create Payment
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
