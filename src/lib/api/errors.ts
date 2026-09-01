export class AppError extends Error {
  constructor(
    public code: string,
    message: string,
    public statusCode: number = 400
  ) {
    super(message)
    this.name = 'AppError'
  }
}

export function handleError(error: any) {
  if (error instanceof AppError) {
    return {
      success: false,
      error: error.code,
      message: error.message,
      statusCode: error.statusCode,
    }
  }

  if (error?.code === 'PGRST116') {
    return {
      success: false,
      error: 'NOT_FOUND',
      message: 'Resource not found',
      statusCode: 404,
    }
  }

  if (error?.message?.includes('duplicate')) {
    return {
      success: false,
      error: 'DUPLICATE_ENTRY',
      message: 'This record already exists',
      statusCode: 409,
    }
  }

  console.error('Unhandled error:', error)

  return {
    success: false,
    error: 'INTERNAL_SERVER_ERROR',
    message: 'An unexpected error occurred',
    statusCode: 500,
  }
}

export function isValidUUID(uuid: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
  return uuidRegex.test(uuid)
}
