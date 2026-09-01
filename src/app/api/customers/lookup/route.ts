import { NextRequest, NextResponse } from 'next/server'
import { withOrgAuth, successResponse, errorResponse } from '@/lib/api/middleware'
import { getLoyaltyCustomerByPhone, getRewardsByCustomerId } from '@/lib/supabase/queries'
import { cleanPhoneNumber, validatePhoneNumber } from '@/lib/auth/validators'
import { handleError, AppError } from '@/lib/api/errors'

async function handler(req: NextRequest, context: any) {
  if (req.method !== 'GET') {
    return NextResponse.json(errorResponse('METHOD_NOT_ALLOWED'), { status: 405 })
  }

  try {
    const { searchParams } = new URL(req.url)
    const phone = searchParams.get('phone')
    const organizationId = context.organizationId

    // Validate phone number
    if (!phone) {
      return NextResponse.json(
        errorResponse('VALIDATION_ERROR', 'Phone number is required'),
        { status: 400 }
      )
    }

    if (!validatePhoneNumber(phone)) {
      return NextResponse.json(
        errorResponse('VALIDATION_ERROR', 'Invalid phone number format'),
        { status: 400 }
      )
    }

    const cleanedPhone = cleanPhoneNumber(phone)

    // Fetch customer
    const customer = await getLoyaltyCustomerByPhone(organizationId, cleanedPhone)

    if (!customer) {
      return NextResponse.json(
        errorResponse('CUSTOMER_NOT_FOUND', 'No active customer found with this phone number'),
        { status: 404 }
      )
    }

    // Fetch rewards
    const rewards = await getRewardsByCustomerId(customer.id)

    const pendingRewards = rewards.filter(r => r.status === 'pending')

    return NextResponse.json(
      successResponse({
        customer,
        rewards: pendingRewards,
        totalPending: pendingRewards.length,
      }),
      { status: 200 }
    )
  } catch (error) {
    const errorResponse = handleError(error)
    return NextResponse.json(errorResponse, { status: errorResponse.statusCode })
  }
}

export const GET = (req: NextRequest, context: any) =>
  withOrgAuth(handler)(req, context)
