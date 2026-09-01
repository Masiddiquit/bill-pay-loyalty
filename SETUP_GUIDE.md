# Bill-Pay Loyalty Platform - Setup Guide

## Prerequisites

- Node.js 18+
- npm or yarn
- GitHub account
- Supabase account
- Vercel account (connected to GitHub)

## 1. Local Setup

### Step 1: Install dependencies
```bash
npm install
```

### Step 2: Environment Variables
Copy `.env.example` to `.env.local` and fill in your credentials:
```bash
cp .env.example .env.local
```

Then update with your actual values:
```
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### Step 3: Run development server
```bash
npm run dev
```

Visit http://localhost:3000

## 2. Supabase Setup

### Step 1: Create a Supabase Project
1. Go to https://supabase.com
2. Sign in or create an account
3. Click "New Project"
4. Fill in project details:
   - Name: `bill-pay-loyalty`
   - Database password: Create a strong password
   - Region: Choose closest to your users

### Step 2: Execute Database Schema
1. In Supabase, go to SQL Editor
2. Click "New Query"
3. Copy the entire contents of `database-schema.sql`
4. Paste into the SQL editor
5. Click "Run"

This will:
- Create all tables
- Set up Row-Level Security (RLS) policies
- Create helper functions
- Create audit logging

### Step 3: Set Up Authentication
1. Go to Authentication > Policies
2. Enable Email & Password authentication
3. Under "Manage Roles", create a service role (optional, for admin operations)

### Step 4: Get Your Credentials
1. Go to Project Settings > API
2. Copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - Anon Public Key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Go to Settings > Database
4. Under Connection String, copy service role key → `SUPABASE_SERVICE_ROLE_KEY`

## 3. GitHub Setup

### Step 1: Create GitHub Repository
1. Go to https://github.com/new
2. Name: `bill-pay-loyalty`
3. Set to Private
4. Click "Create repository"

### Step 2: Push Code
```bash
# Initialize git in project
git init
git add .
git commit -m "Initial commit: Bill-Pay Loyalty Platform"
git branch -M main
git remote add origin https://github.com/@Masiddiquit/bill-pay-loyalty.git
git push -u origin main
```

## 4. Vercel Deployment

### Step 1: Connect GitHub to Vercel
1. Go to https://vercel.com
2. Click "New Project"
3. Select your `bill-pay-loyalty` repository
4. Vercel will auto-detect Next.js

### Step 2: Set Environment Variables
1. In Vercel project settings, go to Environment Variables
2. Add:
   - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Anon key
   - `SUPABASE_SERVICE_ROLE_KEY` = your Service Role key

### Step 3: Deploy
1. Click "Deploy"
2. Wait for build to complete
3. Visit your live URL

## 5. Creating Test Data

After deployment, create test data for your free trial:

```sql
-- Create test organization
INSERT INTO organizations (name, slug, email, subscription_plan, subscription_status)
VALUES ('Test Retailer', 'test-retailer', 'owner@test.com', 'starter', 'trial')
RETURNING id;

-- Replace {org_id} with the ID returned above, then create stores, users, and customers
```

## 6. First Login

1. Visit your app URL
2. Sign up or request a "Magic Link" sign-in
3. Create your organization and stores
4. Invite team members
5. Start adding customers

## Monitoring & Support

### Supabase Dashboard
- Check database usage in Settings > Database
- Monitor auth logs in Authentication > Logs
- View API usage in Settings > API

### Vercel Dashboard
- Check deployment logs under Deployments
- Monitor serverless function usage
- Set up alerts for errors

### Troubleshooting

**Issue: "Cannot read property of undefined" in API routes**
- Ensure SUPABASE_SERVICE_ROLE_KEY is set
- Check Supabase credentials are correct

**Issue: 404 when looking up customers**
- Verify customer data exists in Supabase
- Check RLS policies are configured
- Verify user belongs to correct organization

**Issue: Vercel deployment fails**
- Check build logs for TypeScript errors
- Ensure all environment variables are set
- Run `npm run type-check` locally to verify

## Production Checklist

- [ ] Enable HTTPS only (Vercel default)
- [ ] Set up custom domain
- [ ] Configure CORS if needed
- [ ] Set up backups (Supabase Pro plan)
- [ ] Enable audit logging
- [ ] Set up error tracking (e.g., Sentry)
- [ ] Configure email templates for auth
- [ ] Set up subscription billing
- [ ] Create user documentation
- [ ] Set up monitoring and alerts

## Next Steps

1. Customize branding and colors
2. Implement authentication flows
3. Build out owner dashboards
4. Set up analytics
5. Configure billing/payments
6. Create admin panel for managing organizations
