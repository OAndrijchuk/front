import type { PricelistDoc, PricelistResponse } from '../types/api'

export function getPricelistErrorMessage(doc: PricelistDoc): string | null {
  return doc.error?.msg.$ ?? null
}

export function assertValidPricelistResponse(response: PricelistResponse): void {
  const errorMessage = getPricelistErrorMessage(response.doc)

  if (errorMessage) {
    throw new Error(errorMessage)
  }

  if (!response.doc.list) {
    throw new Error('Pricelist response is missing instances data.')
  }
}
