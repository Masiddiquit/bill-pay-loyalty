-- ============================================================================
-- Bill-Pay Loyalty Platform Database Schema
-- Multi-Tenant PostgreSQL Database with Row-Level Security (RLS)
-- ============================================================================

-- ============================================================================
-- 1. ORGANIZATIONS (Tenants/Businesses)
-- ============================================================================

CREATE TABLE organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  logo_url TEXT,
  website TEXT,
  email TEXT NOT NULL UNIQUE,
  phone TEXT,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'suspended')),
  
  -- Subscription
  subscription_plan TEXT NOT NULL DEFAULT 'free' CHECK (subscription_plan IN ('free', 'starter', 'pro', 'enterprise')),
  subscription_status TEXT NOT NULL DEFAULT 'trial' CHECK (subscription_status IN ('trial', 'active', 'past_due', 'cancelled')),
  trial_start_date TIMESTAMP WITH TIME ZONE,
  trial_end_date TIMESTAMP WITH TIME ZONE,
  subscription_start_date TIMESTAMP WITH TIME ZONE,
  
  -- Billing
  billing_cycle_day INTEGER DEFAULT 1,
  next_billing_date DATE,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE INDEX idx_organizations_slug ON organizations(slug);
CREATE INDEX idx_organizations_status ON organizations(status);
CREATE INDEX idx_organizations_subscription_status ON organizations(subscription_status);

-- ============================================================================
-- 2. STORES (Locations per Organization)
-- ============================================================================

CREATE TABLE stores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  code TEXT NOT NULL,
  address TEXT,
  city TEXT,
  state TEXT,
  postal_code TEXT,
  phone TEXT,
  manager_id UUID,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  
  UNIQUE(organization_id, code)
);

CREATE INDEX idx_stores_organization_id ON stores(organization_id);
CREATE INDEX idx_stores_manager_id ON stores(manager_id);
CREATE INDEX idx_stores_status ON stores(status);

-- ============================================================================
-- 3. USERS (Employees/Staff)
-- ============================================================================

CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT,
  
  -- Role-based access control
  role TEXT NOT NULL CHECK (role IN ('owner', 'manager', 'cashier')),
  
  -- For managers and cashiers: assigned stores
  assigned_store_ids UUID[] DEFAULT '{}',
  
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE INDEX idx_users_organization_id ON users(organization_id);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_status ON users(status);
CREATE UNIQUE INDEX idx_users_email_org ON users(organization_id, email);

-- ============================================================================
-- 4. LOYALTY PROGRAM CONFIGURATION
-- ============================================================================

CREATE TABLE loyalty_programs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  name TEXT NOT NULL DEFAULT 'Standard 6-Month Program',
  
  -- Cycle settings
  cycle_duration_months INTEGER NOT NULL DEFAULT 6,
  gift_per_cycle_count INTEGER NOT NULL DEFAULT 1,
  
  -- Reward configuration
  monthly_reward_options JSONB NOT NULL DEFAULT '[]',
  -- Example: [
  --   {"month": 1, "type": "discount", "value": 5, "label": "$5 Off"},
  --   {"month": 2, "type": "physical", "value": "Free Coffee", "label": "Free Coffee"}
  -- ]
  
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE INDEX idx_loyalty_programs_organization_id ON loyalty_programs(organization_id);

-- ============================================================================
-- 5. LOYALTY CUSTOMERS
-- ============================================================================

CREATE TABLE loyalty_customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  master_account_id TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  
  -- Customer info
  first_name TEXT,
  last_name TEXT,
  email TEXT,
  
  -- Current cycle
  current_cycle_start_date DATE NOT NULL,
  current_cycle_end_date DATE NOT NULL,
  cycle_number INTEGER NOT NULL DEFAULT 1,
  
  -- Status
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'suspended')),
  
  -- Line management (up to 10 lines per master account)
  line_count INTEGER NOT NULL DEFAULT 1 CHECK (line_count >= 1 AND line_count <= 10),
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  
  UNIQUE(organization_id, master_account_id, phone_number)
);

CREATE INDEX idx_loyalty_customers_organization_id ON loyalty_customers(organization_id);
CREATE INDEX idx_loyalty_customers_phone ON loyalty_customers(organization_id, phone_number);
CREATE INDEX idx_loyalty_customers_master_account ON loyalty_customers(master_account_id);
CREATE INDEX idx_loyalty_customers_cycle_dates ON loyalty_customers(current_cycle_start_date, current_cycle_end_date);

-- ============================================================================
-- 6. REWARDS (Per Customer)
-- ============================================================================

CREATE TABLE rewards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  loyalty_customer_id UUID NOT NULL REFERENCES loyalty_customers(id) ON DELETE CASCADE,
  
  -- Reward details
  month_number INTEGER NOT NULL CHECK (month_number >= 1 AND month_number <= 6),
  cycle_number INTEGER NOT NULL,
  reward_type TEXT NOT NULL CHECK (reward_type IN ('discount', 'physical')),
  reward_value TEXT NOT NULL,
  reward_label TEXT NOT NULL,
  
  -- Status
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'redeemed', 'expired')),
  
  redeemed_at TIMESTAMP WITH TIME ZONE,
  redeemed_by_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  redeemed_at_store_id UUID REFERENCES stores(id) ON DELETE SET NULL,
  
  expires_at TIMESTAMP WITH TIME ZONE,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE INDEX idx_rewards_organization_id ON rewards(organization_id);
CREATE INDEX idx_rewards_loyalty_customer_id ON rewards(loyalty_customer_id);
CREATE INDEX idx_rewards_status ON rewards(status);
CREATE INDEX idx_rewards_cycle ON rewards(cycle_number);

-- ============================================================================
-- 7. REDEMPTIONS (Audit log)
-- ============================================================================

CREATE TABLE redemptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  loyalty_customer_id UUID NOT NULL REFERENCES loyalty_customers(id) ON DELETE CASCADE,
  reward_id UUID NOT NULL REFERENCES rewards(id) ON DELETE CASCADE,
  
  -- Redemption details
  redeemed_by_user_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  redeemed_at TIMESTAMP WITH TIME ZONE NOT NULL,
  
  -- Reference to transaction
  transaction_id TEXT,
  notes TEXT,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE INDEX idx_redemptions_organization_id ON redemptions(organization_id);
CREATE INDEX idx_redemptions_store_id ON redemptions(store_id);
CREATE INDEX idx_redemptions_loyalty_customer_id ON redemptions(loyalty_customer_id);
CREATE INDEX idx_redemptions_redeemed_at ON redemptions(redeemed_at);

-- ============================================================================
-- 8. ROW-LEVEL SECURITY POLICIES
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE stores ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE loyalty_programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE loyalty_customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE rewards ENABLE ROW LEVEL SECURITY;
ALTER TABLE redemptions ENABLE ROW LEVEL SECURITY;

-- Organizations: Users can see their own organization
CREATE POLICY organizations_select_own ON organizations
  FOR SELECT USING (
    id IN (SELECT organization_id FROM users WHERE id = auth.uid())
  );

-- Stores: Users can see stores in their organization
CREATE POLICY stores_select_org ON stores
  FOR SELECT USING (
    organization_id IN (SELECT organization_id FROM users WHERE id = auth.uid())
  );

-- Stores: Managers and cashiers can only see assigned stores
CREATE POLICY stores_select_assigned ON stores
  FOR SELECT USING (
    organization_id IN (SELECT organization_id FROM users WHERE id = auth.uid())
    AND (
      auth.uid() IN (SELECT id FROM users WHERE role = 'owner' AND organization_id = stores.organization_id)
      OR id = ANY((SELECT assigned_store_ids FROM users WHERE id = auth.uid()))
    )
  );

-- Users: Can only see users in their organization
CREATE POLICY users_select_org ON users
  FOR SELECT USING (
    organization_id IN (SELECT organization_id FROM users WHERE id = auth.uid())
  );

-- Loyalty Programs: Can see programs in their organization
CREATE POLICY loyalty_programs_select ON loyalty_programs
  FOR SELECT USING (
    organization_id IN (SELECT organization_id FROM users WHERE id = auth.uid())
  );

-- Loyalty Customers: Can see customers in their organization
CREATE POLICY loyalty_customers_select ON loyalty_customers
  FOR SELECT USING (
    organization_id IN (SELECT organization_id FROM users WHERE id = auth.uid())
  );

-- Loyalty Customers: Cashiers can only see customers from their assigned stores
CREATE POLICY loyalty_customers_select_store ON loyalty_customers
  FOR SELECT USING (
    organization_id IN (SELECT organization_id FROM users WHERE id = auth.uid())
    AND (
      auth.uid() IN (SELECT id FROM users WHERE role = 'owner')
      OR auth.uid() IN (SELECT id FROM users WHERE role = 'manager')
      OR auth.uid() IN (SELECT id FROM users WHERE role = 'cashier')
    )
  );

-- Rewards: Can see rewards in their organization
CREATE POLICY rewards_select ON rewards
  FOR SELECT USING (
    organization_id IN (SELECT organization_id FROM users WHERE id = auth.uid())
  );

-- Redemptions: Can see redemptions in their organization
CREATE POLICY redemptions_select ON redemptions
  FOR SELECT USING (
    organization_id IN (SELECT organization_id FROM users WHERE id = auth.uid())
  );

-- ============================================================================
-- 9. HELPER FUNCTIONS
-- ============================================================================

-- Function to get current loyalty cycle
CREATE OR REPLACE FUNCTION get_loyalty_cycle(customer_id UUID)
RETURNS TABLE(cycle_number INT, start_date DATE, end_date DATE) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    lc.cycle_number,
    lc.current_cycle_start_date,
    lc.current_cycle_end_date
  FROM loyalty_customers lc
  WHERE lc.id = customer_id;
END;
$$ LANGUAGE plpgsql;

-- Function to get pending rewards for a customer
CREATE OR REPLACE FUNCTION get_pending_rewards(customer_id UUID)
RETURNS TABLE(id UUID, month_number INT, reward_type TEXT, reward_value TEXT, reward_label TEXT) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    r.id,
    r.month_number,
    r.reward_type,
    r.reward_value,
    r.reward_label
  FROM rewards r
  WHERE r.loyalty_customer_id = customer_id
  AND r.status = 'pending'
  ORDER BY r.month_number ASC;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- 10. AUDIT TABLE
-- ============================================================================

CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  table_name TEXT,
  record_id UUID,
  old_data JSONB,
  new_data JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE INDEX idx_audit_logs_organization_id ON audit_logs(organization_id);
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at);

-- Enable RLS on audit_logs
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY audit_logs_select ON audit_logs
  FOR SELECT USING (
    organization_id IN (SELECT organization_id FROM users WHERE id = auth.uid())
    AND auth.uid() IN (SELECT id FROM users WHERE role = 'owner')
  );
