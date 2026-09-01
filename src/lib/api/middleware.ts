import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { getCurrentUserData } from '@/lib/auth/session'
import { handleError, AppError } from './errors'
import type { ApiResponse } from '@/types'

export async function withAuth(
  handler: (req: NextRequest, context: any) => Promise<NextResponse>
) {
  return async (req: NextRequest, context: any) => {
    try {
      const user = await getCurrentUserData()

      if (!user) {
        return NextResponse.json(
          {
            success: false,
            error: 'UNAUTHORIZED',
            message: 'Authentication required',
          },
          { status: 401 }
        )
      }

      // Pass user data in context
      context.user = user

      return await handler(req, context)
    } catch (error) {
      const errorResponse = handleError(error)
      return NextResponse.json(errorResponse, { status: errorResponse.statusCode })
    }
  }
}

export async function withOrgAuth(
  handler: (req: NextRequest, context: any) => Promise<NextResponse>
) {
  return async (req: NextRequest, context: any) => {
    try {
      const user = await getCurrentUserData()

      if (!user) {
        return NextResponse.json(
          {
            success: false,
            error: 'UNAUTHORIZED',
            message: 'Authentication required',
          },
          { status: 401 }
        )
      }

      // Verify user is active
      if (user.status !== 'active') {
        return NextResponse.json(
          {
            success: false,
            error: 'USER_INACTIVE',
            message: 'Your account is inactive',
          },
          { status: 403 }
        )
      }

      context.user = user
      context.organizationId = user.organization_id

      return await handler(req, context)
    } catch (error) {
      const errorResponse = handleError(error)
      return NextResponse.json(errorResponse, { status: errorResponse.statusCode })
    }
  }
}

export async function withRoleAuth(
  requiredRoles: string[],
  handler: (req: NextRequest, context: any) => Promise<NextResponse>
) {
  return async (req: NextRequest, context: any) => {
    try {
      const user = await getCurrentUserData()

      if (!user) {
        return NextResponse.json(
          {
            success: false,
            error: 'UNAUTHORIZED',
            message: 'Authentication required',
          },
          { status: 401 }
        )
      }

      if (!requiredRoles.includes(user.role)) {
        return NextResponse.json(
          {
            success: false,
            error: 'FORBIDDEN',
            message: 'You do not have permission to access this resource',
          },
          { status: 403 }
        )
      }

      context.user = user
      context.organizationId = user.organization_id

      return await handler(req, context)
    } catch (error) {
      const errorResponse = handleError(error)
      return NextResponse.json(errorResponse, { status: errorResponse.statusCode })
    }
  }
}

export function successResponse<T>(
  data: T,
  message?: string
): ApiResponse<T> {
  return {
    success: true,
    data,
    message,
  }
}

export function errorResponse(
  error: string,
  message?: string
): ApiResponse<null> {
  return {
    success: false,
    error,
    message,
  }
}
