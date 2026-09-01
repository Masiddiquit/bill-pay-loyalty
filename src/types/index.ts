export type UserRole = 'owner' | 'manager' | 'cashier';

export type SubscriptionPlan = 'free' | 'starter' | 'pro' | 'enterprise';
export type SubscriptionStatus = 'trial' | 'active' | 'past_due' | 'cancelled';
export type OrganizationStatus = 'active' | 'inactive' | 'suspended';

export type RewardType = 'discount' | 'physical';
export type RewardStatus = 'pending' | 'redeemed' | 'expired';

export interface Organization {
  id: string;
  name: string;
  slug: string;
  email: string;
  phone?: string;
  subscription_plan: SubscriptionPlan;
  subscription_status: SubscriptionStatus;
  trial_start_date?: string;
  trial_end_date?: string;
  subscription_start_date?: string;
  created_at: string;
  updated_at: string;
}

export interface Store {
  id: string;
  organization_id: string;
  name: string;
  code: string;
  address?: string;
  city?: string;
  state?: string;
  postal_code?: string;
  phone?: string;
  manager_id?: string;
  status: 'active' | 'inactive';
  created_at: string;
  updated_at: string;
}

export interface User {
  id: string;
  organization_id: string;
  email: string;
  full_name: string;
  phone?: string;
  role: UserRole;
  assigned_store_ids: string[];
  status: 'active' | 'inactive';
  created_at: string;
  updated_at: string;
}

export interface LoyaltyCustomer {
  id: string;
  organization_id: string;
  master_account_id: string;
  phone_number: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  current_cycle_start_date: string;
  current_cycle_end_date: string;
  cycle_number: number;
  status: 'active' | 'inactive' | 'suspended';
  line_count: number;
  created_at: string;
  updated_at: string;
}

export interface Reward {
  id: string;
  organization_id: string;
  loyalty_customer_id: string;
  month_number: number;
  cycle_number: number;
  reward_type: RewardType;
  reward_value: string;
  reward_label: string;
  status: RewardStatus;
  redeemed_at?: string;
  redeemed_by_user_id?: string;
  redeemed_at_store_id?: string;
  expires_at?: string;
  created_at: string;
  updated_at: string;
}

export interface Redemption {
  id: string;
  organization_id: string;
  store_id: string;
  loyalty_customer_id: string;
  reward_id: string;
  redeemed_by_user_id: string;
  redeemed_at: string;
  transaction_id?: string;
  notes?: string;
  created_at: string;
}

export interface LoyaltyProgram {
  id: string;
  organization_id: string;
  name: string;
  cycle_duration_months: number;
  gift_per_cycle_count: number;
  monthly_reward_options: RewardOption[];
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface RewardOption {
  month: number;
  type: RewardType;
  value: string;
  label: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}
