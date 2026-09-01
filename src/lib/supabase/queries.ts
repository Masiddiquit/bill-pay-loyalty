import { createServerSupabaseClient } from './server'
import type { LoyaltyCustomer, Reward, Redemption } from '@/types'

export async function getLoyaltyCustomerByPhone(
  organizationId: string,
  phoneNumber: string
): Promise<LoyaltyCustomer | null> {
  const supabase = await createServerSupabaseClient()

  const { data, error } = await supabase
    .from('loyalty_customers')
    .select('*')
    .eq('organization_id', organizationId)
    .eq('phone_number', phoneNumber)
    .eq('status', 'active')
    .single()

  if (error && error.code !== 'PGRST116') {
    console.error('Error fetching loyalty customer:', error)
    throw new Error(`Failed to fetch customer: ${error.message}`)
  }

  return data || null
}

export async function getRewardsByCustomerId(
  customerId: string
): Promise<Reward[]> {
  const supabase = await createServerSupabaseClient()

  const { data, error } = await supabase
    .from('rewards')
    .select('*')
    .eq('loyalty_customer_id', customerId)
    .order('month_number', { ascending: true })

  if (error) {
    console.error('Error fetching rewards:', error)
    throw new Error(`Failed to fetch rewards: ${error.message}`)
  }

  return data || []
}

export async function redeemReward(
  rewardId: string,
  userId: string,
  storeId: string,
  organizationId: string
): Promise<Redemption> {
  const supabase = await createServerSupabaseClient()

  // Get reward details
  const { data: reward, error: rewardError } = await supabase
    .from('rewards')
    .select('loyalty_customer_id')
    .eq('id', rewardId)
    .single()

  if (rewardError) {
    throw new Error(`Failed to fetch reward: ${rewardError.message}`)
  }

  // Update reward status
  const { error: updateError } = await supabase
    .from('rewards')
    .update({
      status: 'redeemed',
      redeemed_at: new Date().toISOString(),
      redeemed_by_user_id: userId,
      redeemed_at_store_id: storeId,
    })
    .eq('id', rewardId)

  if (updateError) {
    throw new Error(`Failed to update reward: ${updateError.message}`)
  }

  // Create redemption record
  const { data: redemption, error: redemptionError } = await supabase
    .from('redemptions')
    .insert([
      {
        organization_id: organizationId,
        store_id: storeId,
        loyalty_customer_id: reward.loyalty_customer_id,
        reward_id: rewardId,
        redeemed_by_user_id: userId,
        redeemed_at: new Date().toISOString(),
      },
    ])
    .select()
    .single()

  if (redemptionError) {
    throw new Error(`Failed to create redemption: ${redemptionError.message}`)
  }

  return redemption
}

export async function getCustomerRedemptionHistory(
  customerId: string,
  limit: number = 10
): Promise<Redemption[]> {
  const supabase = await createServerSupabaseClient()

  const { data, error } = await supabase
    .from('redemptions')
    .select('*')
    .eq('loyalty_customer_id', customerId)
    .order('redeemed_at', { ascending: false })
    .limit(limit)

  if (error) {
    throw new Error(`Failed to fetch redemption history: ${error.message}`)
  }

  return data || []
}
