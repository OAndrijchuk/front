import { PRICELIST_REQUEST } from '../constants/pricelistRequest'
import { formatRentPeriodLabel, isRentPeriod } from '../constants/periodLabels'
import type {
  ApiInstanceElement,
  ApiPriceItem,
  DataCenterOption,
  ForexTariff,
  ForexTariffsViewModel,
  PricelistCatalog,
  PricelistResponse,
  RentPeriod,
  RentPeriodOption,
} from '../types'
import { extractForexTariffsFromResponse } from './filterForexTariffs'
import {
  buildPresentation,
  buildSpecs,
  formatDatacenterLabel,
  readTagGroup,
} from './mapApiFields'

function isPriceList(
  price: ApiPriceItem | readonly ApiPriceItem[],
): price is readonly ApiPriceItem[] {
  return Array.isArray(price)
}

function normalizePrices(
  price: ApiPriceItem | readonly ApiPriceItem[],
): readonly ApiPriceItem[] {
  if (isPriceList(price)) {
    return price
  }

  return [price]
}

export function parsePlanNumber(title: string): number | null {
  const match = title.match(/Cloud Forex\s+(\d+)/i)
  return match ? Number(match[1]) : null
}

function parseDatacenterSuffix(title: string): string {
  const [, suffix = ''] = title.split('|').map((part) => part.trim())
  return suffix
}

function parseTariffName(title: string): string {
  const [name = title] = title.split('|').map((part) => part.trim())
  return name
}

function extractDatacenters(response: PricelistResponse): DataCenterOption[] {
  const allowedIds = PRICELIST_REQUEST.datacenter.split(',')
  const datacenters = response.doc.datacenters ?? []

  return allowedIds.flatMap((id) => {
    const datacenter = datacenters.find((item) => item.$id === id)

    if (!datacenter) {
      return []
    }

    return [
      {
        id,
        label: formatDatacenterLabel(datacenter.$name),
        suffix: datacenter.$name.split('[')[0]?.trim() ?? '',
      },
    ]
  })
}

function extractAvailablePeriods(
  instances: readonly ApiInstanceElement[],
): RentPeriodOption[] {
  const periodSet = new Set<RentPeriod>()

  for (const instance of instances) {
    for (const tag of readTagGroup(instance.fperiod)) {
      if (tag !== 'any' && isRentPeriod(tag)) {
        periodSet.add(tag)
      }
    }
  }

  const order: RentPeriod[] = ['-50', '1', '3', '6', '12']

  return order
    .filter((period) => periodSet.has(period))
    .map((period) => ({
      value: period,
      label: formatRentPeriodLabel(period),
    }))
}

function collectPlanNumbers(
  instances: readonly ApiInstanceElement[],
): readonly number[] {
  return [
    ...new Set(
      instances
        .map((item) => parsePlanNumber(item.title.$))
        .filter((value): value is number => value !== null),
    ),
  ].sort((left, right) => left - right)
}

function mapForexTariff(
  item: ApiInstanceElement,
  period: RentPeriod,
  planNumbers: readonly number[],
): ForexTariff | null {
  const title = item.title.$
  const planNumber = parsePlanNumber(title)

  if (!planNumber) {
    return null
  }

  const prices = normalizePrices(item.prices.price)
  const selectedPrice = prices.find((price) => price.period.$ === period)

  if (!selectedPrice) {
    return null
  }

  const flabelTags = readTagGroup(item.flabel).map((tag) =>
    decodeURIComponent(tag),
  )

  return {
    id: item.id.$,
    keyvalue: item.keyvalue.$,
    planNumber,
    name: parseTariffName(title),
    datacenterId: item.datacenter.id.$,
    datacenterSuffix: parseDatacenterSuffix(title),
    currency: selectedPrice.currency.$,
    price: Number(selectedPrice.cost.$),
    period,
    specs: buildSpecs(item.detail, flabelTags),
    presentation: buildPresentation(item, planNumber, planNumbers),
    orderFunc: item.buttons.button.$func,
  }
}

export function parsePricelistCatalog(response: PricelistResponse): PricelistCatalog {
  const forexInstances = extractForexTariffsFromResponse(response)

  return {
    datacenters: extractDatacenters(response),
    availablePeriods: extractAvailablePeriods(forexInstances),
    forexInstances,
    planNumbers: collectPlanNumbers(forexInstances),
  }
}

export function selectForexTariffsView(
  catalog: PricelistCatalog,
  datacenterId: string,
  period: RentPeriod,
): ForexTariffsViewModel {
  const tariffs = catalog.forexInstances
    .map((item) => mapForexTariff(item, period, catalog.planNumbers))
    .filter((item): item is ForexTariff => item !== null)
    .filter((item) => item.datacenterId === datacenterId)
    .sort((left, right) => left.planNumber - right.planNumber)

  return {
    tariffs,
    datacenters: catalog.datacenters,
    availablePeriods: catalog.availablePeriods,
  }
}

export function formatPrice(currency: string, amount: number): string {
  const symbol = currency === 'EUR' ? '€' : currency
  return `${symbol} ${amount.toFixed(2)}`
}

export function getPeriodUnitLabel(period: RentPeriod): string {
  if (period === '-50') {
    return 'day'
  }

  if (period === '1') {
    return 'month'
  }

  return `${period} months`
}
