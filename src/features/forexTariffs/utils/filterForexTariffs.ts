import type { ApiInstanceElement, ApiListSection, PricelistResponse } from '../types/api'

const FOREX_TITLE_TAG = 'forex_server'
const FOREX_TITLE_PATTERN = /^Cloud Forex\s+\d+/i

export function isForexTariffInstance(item: ApiInstanceElement): boolean {
  if (item.title_tag.$ !== FOREX_TITLE_TAG) {
    return false
  }

  return FOREX_TITLE_PATTERN.test(item.title.$.trim())
}

export function filterForexTariffs(
  items: readonly ApiInstanceElement[],
): ApiInstanceElement[] {
  return items.filter(isForexTariffInstance)
}

export function isInstancesListSection(
  section: ApiListSection,
): section is ApiListSection & {
  readonly $name: 'instances'
  readonly elem: readonly ApiInstanceElement[]
} {
  return section.$name === 'instances' && Array.isArray(section.elem)
}

export function extractInstancesFromResponse(
  response: PricelistResponse,
): readonly ApiInstanceElement[] {
  const list = response.doc.list

  if (!list) {
    return []
  }

  const instancesSection = list.find(isInstancesListSection)
  return instancesSection?.elem ?? []
}

export function extractForexTariffsFromResponse(
  response: PricelistResponse,
): ApiInstanceElement[] {
  return filterForexTariffs(extractInstancesFromResponse(response))
}
