import { createServerSupabaseClient } from './server'

export async function getCurrentUser() {
  const supabase = await createServerSupabaseClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  return user
}

export async function getCurrentUserData() {
  const supabase = await createServerSupabaseClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const { data: userData, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', user.id)
    .single()

  if (error) {
    console.error('Error fetching user data:', error)
    return null
  }

  return userData
}

export async function checkUserPermission(
  userId: string,
  organizationId: string
) {
  const supabase = await createServerSupabaseClient()

  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .eq('organization_id', organizationId)
    .single()

  if (error) {
    return false
  }

  return data !== null
}

export async function verifyStoreAccess(
  userId: string,
  storeId: string
) {
  const supabase = await createServerSupabaseClient()

  const { data: userData } = await supabase
    .from('users')
    .select('role, assigned_store_ids')
    .eq('id', userId)
    .single()

  if (!userData) return false

  // Owner has access to all stores
  if (userData.role === 'owner') return true

  // Check if store is assigned to this user
  return (userData.assigned_store_ids || []).includes(storeId)
}
