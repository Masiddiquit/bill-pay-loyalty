import { NextRequest, NextResponse } from 'next/server'
import { withOrgAuth, successResponse, errorResponse } from '@/lib/api/middleware'
import { redeemReward, getRewardsByCustomerId } from '@/lib/supabase/queries'
import { handleError, AppError } from '@/lib/api/errors'
import { isValidUUID } from '@/lib/api/errors'
import { createServerSupabaseClient } from '@/lib/supabase/server'

async function handler(req: NextRequest, context: any) {
  if (req.method !== 'POST') {
    return NextResponse.json(errorResponse('METHOD_NOT_ALLOWED'), { status: 405 })
  }

  try {
    const body = await req.json()
    const { reward_id, store_id } = body
    const user = context.user
    const organizationId = context.organizationId

    // Validate inputs
    if (!reward_id || !isValidUUID(reward_id)) {
      return NextResponse.json(
        errorResponse('VALIDATION_ERROR', 'Invalid reward ID'),
        { status: 400 }
      )
    }

    if (!store_id || !isValidUUID(store_id)) {
      return NextResponse.json(
        errorResponse('VALIDATION_ERROR', 'Invalid store ID'),
        { status: 400 }
      )
    }

    // Verify user has access to this store
    const supabase = await createServerSupabaseClient()
    const { data: userStore } = await supabase
      .from('stores')
      .select('id')
      .eq('id', store_id)
      .eq('organization_id', organizationId)
      .single()

    if (!userStore) {
      return NextResponse.json(
        errorResponse('FORBIDDEN', 'You do not have access to this store'),
        { status: 403 }
      )
    }

    // Redeem reward
    const redemption = await redeemReward(reward_id, user.id, store_id, organizationId)

    return NextResponse.json(
      successResponse({
        redemption,
        message: 'Reward redeemed successfully',
      }),
      { status: 200 }
    )
  } catch (error) {
    const errorResponse = handleError(error)
    return NextResponse.json(errorResponse, { status: errorResponse.statusCode })
  }
}

export const POST = (req: NextRequest, context: any) =>
  withOrgAuth(handler)(req, context)
