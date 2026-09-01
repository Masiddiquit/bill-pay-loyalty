# Bill-Pay Loyalty Platform

Production-ready B2B SaaS for retail bill-pay loyalty programs with multi-tenant architecture.

## Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/@Masiddiquit/bill-pay-loyalty.git
   cd bill-pay-loyalty
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Fill in your Supabase credentials.

4. **Run development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000)

## Architecture

- **Frontend:** Next.js 14 with App Router + React + TypeScript
- **Styling:** Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** Supabase (PostgreSQL) with Row-Level Security (RLS)
- **Authentication:** Supabase Auth
- **Deployment:** Vercel

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth pages
│   ├── (dashboard)/       # Protected routes
│   ├── (cashier)/         # Cashier tool
│   └── api/               # API routes
├── components/            # Reusable React components
├── lib/                   # Utilities & helpers
│   ├── supabase/         # Supabase client & queries
│   ├── auth/             # Authentication utilities
│   └── types/            # TypeScript types
├── types/                # Global TypeScript types
└── styles/               # Global styles
```

## Features

### 1. Bill-Pay Loyalty Program
- 6-month loyalty cycles
- One gift per master account per month
- Configurable rewards (physical items or $5-10 discounts)

### 2. Cashier Redemption Tool
- Phone number lookup
- View reward status
- Redeem rewards
- Line count management (up to 10 lines per account)

### 3. Multi-Tenant Business Management
- Owner manages multiple stores
- Manager assigned to specific stores
- Full data isolation per business

### 4. Role-Based Access Control
- Owner (full access)
- Manager (store-specific)
- Cashier (redemption only)

### 5. Analytics & Reporting
- Redemptions by store
- Customer growth tracking
- Reward-type performance

### 6. Subscription & Billing
- Trial tracking
- Payment status
- Partial access enforcement

## Security

- Row-Level Security (RLS) in Supabase
- API route authentication
- Type-safe database queries
- Input validation at all layers
- Secure token handling

## Deployment

### Vercel
- Connected to GitHub
- Automatic deployments on push
- Environment variables configured
- Database migrations automated

### Supabase
- PostgreSQL database
- RLS policies for multi-tenancy
- Automatic backups
- Built-in authentication

## Development

```bash
# Run dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type checking
npm run type-check

# Linting
npm run lint

# Run tests
npm test
```

## Database Schema

See `/docs/database-schema.sql` for the complete schema.

Key tables:
- `organizations` - Business accounts
- `stores` - Store locations
- `users` - User accounts
- `loyalty_customers` - Customer loyalty records
- `rewards` - Reward configurations
- `redemptions` - Redemption history

## Support

For issues or questions, please create an issue on GitHub.

## License

Proprietary - All rights reserved
