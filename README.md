# XPay Mini Console

A small console for a fake payment service built with Next.js, TypeScript, and Tailwind CSS. This application allows merchants to create payments, generate payment links, and track payment statuses.

## Features

- **Create Payments**: Merchants can create new payments with amount and order ID
- **Payment Links**: Generate public payment links for customers
- **Status Tracking**: Track payments from pending to paid or canceled
- **Search & Filter**: Search by order ID and filter by payment status
- **Real-time Updates**: Server actions with automatic revalidation

## Tech Stack

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling [[memory:6077786]]
- **Server Actions** for form handling
- **In-memory storage** for development

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd xpay-console
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── page.tsx                 # Home page with payment list
│   ├── new/page.tsx            # Create new payment form
│   ├── payments/[id]/page.tsx  # Payment details page
│   ├── pay/[publicId]/page.tsx # Customer payment page
│   ├── not-found.tsx           # 404 error page
│   └── layout.tsx              # Root layout
├── lib/
│   ├── types.ts                # TypeScript type definitions
│   ├── db.ts                   # In-memory data storage
│   ├── id.ts                   # ID generation utilities
│   └── actions/
│       └── payments.ts         # Server actions for payments
```

## API Routes

The application uses Next.js Server Actions instead of API routes:

- `createPaymentAction()` - Creates a new payment
- `markPaidAction(publicId)` - Marks payment as paid
- `markCanceledAction(publicId)` - Marks payment as canceled

## Data Model

```typescript
type Payment = {
  id: string;                    // pay_xxx (system id)
  publicId: string;              // token for /pay/[publicId]
  amount: number;                // cents (e.g., 1000 = 10.00)
  currency: 'EGP';               // Fixed currency
  status: 'pending' | 'paid' | 'canceled';
  merchantOrderId: string;       // Your order ID
  createdAt: string;             // ISO timestamp
  updatedAt: string;             // ISO timestamp
}
```

## Usage

### For Merchants

1. **Create Payment**: Go to `/new` and fill in amount and order ID
2. **View Payments**: Home page shows all payments with search and filter
3. **Payment Details**: Click on any payment to see details and copy payment link
4. **Share Link**: Share the payment link with customers

### For Customers

1. **Receive Link**: Get payment link from merchant
2. **Review Details**: See payment amount and order information
3. **Mark Status**: Click "Mark as Paid" or "Cancel Payment"
4. **Confirmation**: See final status confirmation

## Environment Variables

Create a `.env.local` file (optional):

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Development Notes

- **Storage**: Uses in-memory storage for development. Data resets on server restart.
- **Sample Data**: Includes 3 sample payments for testing
- **Revalidation**: Uses `revalidatePath()` for real-time updates
- **Accessibility**: Basic ARIA labels and keyboard navigation
- **Responsive**: Mobile-first design with Tailwind CSS

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy automatically

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Testing

The application includes sample data for immediate testing:

- **ORDER-001**: Pending payment (25.00 EGP)
- **ORDER-002**: Paid payment (15.00 EGP)  
- **ORDER-003**: Canceled payment (35.00 EGP)

## Future Enhancements

- Database integration (PostgreSQL, MongoDB)
- User authentication
- Payment webhooks
- Email notifications
- Payment analytics
- Bulk operations
- Export functionality

## License

MIT License - see LICENSE file for details.
