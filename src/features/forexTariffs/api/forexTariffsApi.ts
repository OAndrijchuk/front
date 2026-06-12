import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import {
  buildPricelistFormBody,
  PRICELIST_API_URL,
  PRICELIST_REQUEST,
} from '../constants/pricelistRequest'
import type { PricelistCatalog, PricelistResponse } from '../types'
import { assertValidPricelistResponse } from '../utils/assertPricelistResponse'
import { parsePricelistCatalog } from '../utils/parseApiResponse'

export const forexTariffsApi = createApi({
  reducerPath: 'forexTariffsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: PRICELIST_API_URL,
    prepareHeaders: (headers) => {
      headers.set('Content-Type', 'application/x-www-form-urlencoded')
      return headers
    },
  }),
  endpoints: (builder) => ({
    getPricelist: builder.query<PricelistCatalog, void>({
      query: () => ({
        url: '',
        method: 'POST',
        body: buildPricelistFormBody(PRICELIST_REQUEST),
      }),
      transformResponse: (response: PricelistResponse) => {
        assertValidPricelistResponse(response)
        return parsePricelistCatalog(response)
      },
    }),
  }),
})

export const { useGetPricelistQuery } = forexTariffsApi
