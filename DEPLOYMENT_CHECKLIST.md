# Bill-Pay Loyalty Platform - Deployment Checklist

## Pre-Deployment (Local Setup)

- [ ] Clone repository
- [ ] Install dependencies: `npm install`
- [ ] Copy `.env.example` to `.env.local`
- [ ] Fill in Supabase credentials
- [ ] Run development server: `npm run dev`
- [ ] Test authentication flow
- [ ] Test cashier redemption tool
- [ ] Test owner dashboard

## Supabase Setup

- [ ] Create Supabase project
- [ ] Run `database-schema.sql` in SQL Editor
  - [ ] Verify all tables created
  - [ ] Verify RLS policies enabled
  - [ ] Verify functions created
- [ ] Configure Authentication
  - [ ] Enable Email/Password auth
  - [ ] Set up email templates
  - [ ] Configure redirect URLs
- [ ] Get API keys
  - [ ] Project URL → `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] Anon Public Key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - [ ] Service Role Key → `SUPABASE_SERVICE_ROLE_KEY`
- [ ] Set up database backups (Pro plan)
- [ ] Enable audit logging
- [ ] Set up monitoring

## GitHub Setup

- [ ] Create private GitHub repository
- [ ] Initialize git in project
  - `git init`
  - `git add .`
  - `git commit -m "Initial commit"`
  - `git branch -M main`
  - `git remote add origin https://github.com/@Masiddiquit/bill-pay-loyalty.git`
  - `git push -u origin main`
- [ ] Verify all files committed (check `.gitignore`)
- [ ] Add GitHub Secrets (optional, for CI/CD)

## Vercel Deployment

- [ ] Sign in to Vercel
- [ ] Click "New Project"
- [ ] Select GitHub repository
- [ ] Vercel auto-detects Next.js (confirm)
- [ ] Add Environment Variables:
  - [ ] `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - [ ] `SUPABASE_SERVICE_ROLE_KEY`
- [ ] Click "Deploy"
- [ ] Wait for deployment to complete
- [ ] Verify deployment succeeds
- [ ] Test app on Vercel URL
- [ ] Set up custom domain (optional)
- [ ] Configure automatic deployments on push

## Production Verification

### Security
- [ ] HTTPS is enabled
- [ ] Environment variables not exposed
- [ ] Database passwords secured
- [ ] API keys not in source code
- [ ] RLS policies enforced
- [ ] CORS configured correctly

### Functionality
- [ ] Home page loads
- [ ] Sign up creates user in Supabase
- [ ] Login redirects to dashboard
- [ ] Cashier tool looks up customers
- [ ] Rewards display correctly
- [ ] Phone number validation works
- [ ] Error messages are helpful

### Performance
- [ ] Initial page load < 3 seconds
- [ ] API responses < 500ms
- [ ] Database queries optimized
- [ ] Images compressed
- [ ] CSS/JS minified

### Monitoring
- [ ] Set up Vercel Analytics
- [ ] Set up error tracking (Sentry)
- [ ] Set up logging
- [ ] Set up alerts for errors
- [ ] Monitor database usage

## First Users Setup

- [ ] Create first test organization
- [ ] Add 5 test stores
- [ ] Add test users (owner, manager, cashier)
- [ ] Add test customers with phone numbers
- [ ] Add test rewards
- [ ] Test full redemption flow
- [ ] Verify multi-tenant isolation
- [ ] Test role-based access

## Post-Deployment

- [ ] Share deployment URL with test users
- [ ] Collect feedback
- [ ] Monitor error logs
- [ ] Track performance metrics
- [ ] Plan next features
- [ ] Document known issues
- [ ] Set up regular backups

## Monitoring & Maintenance

### Daily
- [ ] Check Vercel deployment status
- [ ] Monitor error logs
- [ ] Check database usage

### Weekly
- [ ] Review analytics
- [ ] Check user feedback
- [ ] Update dependencies (if needed)
- [ ] Verify backups

### Monthly
- [ ] Review security logs
- [ ] Update documentation
- [ ] Plan next features
- [ ] Audit RLS policies

## Scaling Checklist (When Ready)

- [ ] Database indexes are optimized
- [ ] API rate limiting configured
- [ ] Caching strategy implemented
- [ ] CDN configured (Vercel default)
- [ ] Database connection pooling set up
- [ ] Monitoring alerts configured
- [ ] Disaster recovery plan documented
- [ ] Load testing completed

## Emergency Procedures

### If Database is Down
1. Check Supabase status page
2. Verify credentials are correct
3. Check database connection in logs
4. Contact Supabase support

### If Deployment Fails
1. Check build logs in Vercel
2. Verify environment variables
3. Run `npm run type-check` locally
4. Check for recent code changes
5. Rollback to previous deployment

### If Performance Degrades
1. Check database query performance
2. Review error logs
3. Check API response times
4. Verify no N+1 queries
5. Consider caching strategy

## Success Criteria

✅ All checklist items complete
✅ App accessible at production URL
✅ All core features working
✅ No console errors
✅ No broken links
✅ Authentication working
✅ Data isolated per tenant
✅ Error handling graceful
✅ Performance acceptable
✅ Monitoring active

## Go-Live Date

Once all items are checked, the app is ready for your free trial users!
