import type { PricelistRequestPayload } from '../types/api'

export const PRICELIST_API_URL = 'https://api.zomrodev.online/v1/api/proxy/'

export const PRICELIST_REQUEST: PricelistRequestPayload = {
  func: 'v2.instances.order.pricelist',
  out: 'json',
  lang: 'en',
  page: 1,
  page_size: 999,
  datacenter: '12,17,19',
}

export function buildPricelistFormBody(
  payload: PricelistRequestPayload,
): string {
  return new URLSearchParams({
    func: payload.func,
    out: payload.out,
    lang: payload.lang,
    page: String(payload.page),
    page_size: String(payload.page_size),
    datacenter: payload.datacenter,
  }).toString()
}
