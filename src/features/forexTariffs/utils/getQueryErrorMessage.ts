import type { SerializedError } from '@reduxjs/toolkit'
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query'

type QueryError = FetchBaseQueryError | SerializedError | undefined

function isFetchBaseQueryError(error: QueryError): error is FetchBaseQueryError {
  return typeof error === 'object' && error !== null && 'status' in error
}

export function getQueryErrorMessage(error: QueryError): string {
  if (!error) {
    return 'Unable to load tariff data. Please try again later.'
  }

  if (isFetchBaseQueryError(error)) {
    if (error.status === 'FETCH_ERROR') {
      return 'The server is unavailable. Check your internet connection and try again.'
    }

    if (error.status === 'PARSING_ERROR') {
      return 'Received an invalid response from the server.'
    }

    if ('error' in error && typeof error.error === 'string' && error.error.length > 0) {
      return error.error
    }

    if (
      typeof error.data === 'object' &&
      error.data !== null &&
      'message' in error.data &&
      typeof error.data.message === 'string'
    ) {
      return error.data.message
    }

    if (typeof error.status === 'number') {
      return `Request failed with status ${error.status}.`
    }
  }

  if ('message' in error && typeof error.message === 'string' && error.message.length > 0) {
    return error.message
  }

  return 'Unable to load tariff data. Please try again later.'
}
