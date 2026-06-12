import type { RentPeriod } from '../types'

const PERIOD_LABELS: Record<RentPeriod, string> = {
  '-50': '1 day',
  '1': '1 Month',
  '3': '3 month',
  '6': '6 month',
  '12': '12 month',
}

export function formatRentPeriodLabel(period: RentPeriod): string {
  return PERIOD_LABELS[period]
}

export function isRentPeriod(value: string): value is RentPeriod {
  return value in PERIOD_LABELS
}
