# Technical Documentation - XPay Mini Console

## Architecture Overview

The XPay Mini Console is built using Next.js 15 with the App Router, following modern React patterns and server-side rendering best practices.

## Key Technical Decisions

### 1. Server Actions over API Routes
**Decision**: Used Next.js Server Actions instead of traditional API routes
**Rationale**: 
- Simplified form handling without client-side JavaScript
- Automatic CSRF protection
- Better integration with forms and progressive enhancement
- Reduced boilerplate code

### 2. In-Memory Storage
**Decision**: Used in-memory storage for development
**Rationale**:
- Quick setup for demo purposes
- No external dependencies
- Easy to reset and test
- Can be easily replaced with database later

### 3. TypeScript for Type Safety
**Decision**: Full TypeScript implementation
**Rationale**:
- Catch errors at compile time
- Better IDE support and autocomplete
- Self-documenting code
- Easier refactoring

### 4. Tailwind CSS for Styling
**Decision**: Used Tailwind CSS for all styling
**Rationale**:
- Rapid development with utility classes
- Consistent design system
- Responsive by default
- No custom CSS maintenance

## Data Flow

### Payment Creation Flow
1. User fills form on `/new` page
2. Form submits to `createPaymentAction` server action
3. Server validates input and creates payment record
4. Server calls `revalidatePath('/')` to update home page
5. User redirected to payment details page

### Payment Status Update Flow
1. Customer clicks "Mark as Paid" or "Cancel" on `/pay/[publicId]`
2. Form submits to `markPaidAction` or `markCanceledAction`
3. Server updates payment status in memory
4. Server calls `revalidatePath()` on multiple paths
5. Customer sees updated status immediately

### Real-time Updates
- Uses `revalidatePath()` after each server action
- Updates home page, payment details, and payment link pages
- No WebSocket or polling required for demo

## File Structure Explained

```
src/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                 # Home page (/) - payment list
│   ├── new/page.tsx            # Create payment (/new)
│   ├── payments/[id]/page.tsx  # Payment details (/payments/[id])
│   ├── pay/[publicId]/page.tsx # Customer page (/pay/[publicId])
│   └── not-found.tsx           # 404 page
├── lib/
│   ├── types.ts                # TypeScript definitions
│   ├── db.ts                   # Data storage layer
│   ├── id.ts                   # ID generation utilities
│   └── actions/
│       └── payments.ts         # Server actions
```

## State Management

### Server State
- All payment data stored in memory on server
- Accessed through server actions and page components
- Automatically revalidated after mutations

### Client State
- Minimal client state needed
- Form state handled by native HTML forms
- No complex state management library required

## Security Considerations

### Input Validation
- Server-side validation in all actions
- TypeScript types provide compile-time safety
- HTML form validation as first line of defense

### CSRF Protection
- Automatic with Next.js Server Actions
- No additional CSRF tokens needed

### Data Exposure
- Public IDs are random strings (not sequential)
- No sensitive data in URLs
- Server-side data access only

## Performance Optimizations

### Server Components
- All pages are Server Components by default
- Data fetched on server, no client-side API calls
- Reduced JavaScript bundle size

### Revalidation Strategy
- Targeted revalidation with `revalidatePath()`
- Only updates affected pages
- No full page reloads

### Responsive Design
- Mobile-first approach with Tailwind
- Optimized for all screen sizes
- Fast loading on mobile devices

## Error Handling

### 404 Pages
- Custom `not-found.tsx` for missing payments
- Graceful degradation for invalid public IDs

### Form Validation
- Client-side HTML validation
- Server-side validation with error messages
- User-friendly error states

### Loading States
- Server Actions handle loading automatically
- Form disabled during submission
- Clear feedback to users

## Accessibility Features

### Semantic HTML
- Proper heading hierarchy (h1, h2, h3)
- Form labels associated with inputs
- Button elements for interactive elements

### Keyboard Navigation
- All interactive elements keyboard accessible
- Focus management for forms
- Skip links for screen readers

### ARIA Labels
- Status indicators with appropriate ARIA labels
- Form validation messages
- Loading state announcements

## Development Assumptions

### Environment
- Development on localhost:3000
- Production deployment to Vercel or similar
- No authentication required for demo

### Data Persistence
- In-memory storage (data lost on restart)
- Sample data included for immediate testing
- Easy to replace with database

### Browser Support
- Modern browsers with ES6+ support
- Progressive enhancement approach
- Graceful degradation for older browsers

## Future Technical Considerations

### Database Integration
- Replace in-memory storage with PostgreSQL/MongoDB
- Add database migrations
- Implement connection pooling

### Authentication
- Add NextAuth.js or similar
- Protect merchant routes
- Add user management

### Real-time Features
- WebSocket connections for live updates
- Server-sent events for status changes
- Optimistic updates for better UX

### Caching Strategy
- Redis for session storage
- CDN for static assets
- Database query optimization

### Monitoring
- Error tracking with Sentry
- Performance monitoring
- User analytics

## Testing Strategy

### Current State
- Manual testing with sample data
- Browser testing across devices
- Form validation testing

### Future Enhancements
- Unit tests for utility functions
- Integration tests for server actions
- E2E tests with Playwright
- API contract testing

## Deployment Considerations

### Environment Variables
- `NEXT_PUBLIC_APP_URL` for absolute URLs
- Database connection strings (future)
- API keys for external services (future)

### Build Optimization
- Automatic code splitting
- Image optimization
- Bundle analysis and optimization

### Security Headers
- HTTPS enforcement
- Content Security Policy
- XSS protection headers
