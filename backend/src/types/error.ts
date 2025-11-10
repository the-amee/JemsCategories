// backend/src/types/error.ts
export interface PrismaError extends Error {
  code?: string
  meta?: any
}

export function isPrismaError(error: unknown): error is PrismaError {
  return typeof error === 'object' && error !== null && 'code' in error
}