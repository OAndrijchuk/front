import type {
  ApiDetailItem,
  ApiInstanceElement,
  ApiTagGroup,
  BillmgrTextNode,
} from '../types/api'
import { clampTerminalIconVariant } from '../../../components/TerminalIcon/terminalIconTypes'
import type { TariffPresentation, TariffSpecs } from '../types'

function readValue(items: readonly ApiDetailItem[], name: string): string {
  return items.find((item) => item.name.$ === name)?.value.$?.trim() ?? ''
}

function normalizeTagNodes(
  tag: BillmgrTextNode | readonly BillmgrTextNode[] | undefined,
): readonly string[] {
  if (!tag) {
    return []
  }

  if (Array.isArray(tag)) {
    return tag.map((node) => node.$)
  }

  return [(tag as BillmgrTextNode).$]
}

export function readTagGroup(group: ApiTagGroup | undefined): readonly string[] {
  return normalizeTagNodes(group?.tag)
}

export function decodeFlabelTags(tags: readonly string[]): string[] {
  return tags.map((tag) => decodeURIComponent(tag))
}

export function buildSpecs(
  details: readonly ApiDetailItem[],
  flabelTags: readonly string[],
): TariffSpecs {
  const cpuVendor = flabelTags
    .find((tag) => tag.startsWith('cpu:'))
    ?.split(':')[1]
    ?.trim()

  return {
    cpu: cpuVendor ? `${cpuVendor} CPU` : readValue(details, 'CPU count'),
    cores: readValue(details, 'CPU count'),
    ram: readValue(details, 'Memory'),
    nvme: readValue(details, 'Disk space'),
    speed: readValue(details, 'Port speed'),
  }
}

export function parseTerminals(details: readonly ApiDetailItem[]): number {
  const cores = Number.parseInt(readValue(details, 'CPU count'), 10)
  return Number.isFinite(cores) && cores > 0 ? cores : 1
}

export function resolveTerminalIconVariant(
  terminals: number,
): TariffPresentation['terminalIconVariant'] {
  return clampTerminalIconVariant(terminals)
}

export function buildSpecsSummary(
  details: readonly ApiDetailItem[],
  terminals: number,
): string {
  const ram = readValue(details, 'Memory').replace(/\s*gb/i, '')
  const disk = readValue(details, 'Disk space').replace(/\s*gb/i, '')
  const speed = readValue(details, 'Port speed')

  return `${terminals} TRM · ${ram} RAM · ${disk} NVMe · ${speed}`
}

const FEATURE_DETAIL_SKIP = new Set([
  'CPU count',
  'Memory',
  'Disk space',
  'Port speed',
])

export function buildFeatures(details: readonly ApiDetailItem[]): string[] {
  return details
    .filter((item) => !FEATURE_DETAIL_SKIP.has(item.name.$))
    .map((item) => `${item.name.$}: ${item.value.$.trim()}`)
}

export function buildTags(flabelTags: readonly string[]): string[] {
  const tags: string[] = []

  for (const tag of flabelTags) {
    const [key, value = ''] = tag.split(':')

    if (!key || !value || key === 'soldout') {
      continue
    }

    if (key === 'cpu') {
      tags.push(`${value} CPU`)
      continue
    }

    if (key === 'os' || key === 'type') {
      tags.push(value)
    }
  }

  return tags
}

export function resolveCardVariant(
  planNumber: number,
  planNumbers: readonly number[],
): TariffPresentation['variant'] {
  const maxPlan = Math.max(...planNumbers)

  if (planNumber === maxPlan && maxPlan > 1) {
    return 'premium'
  }

  if (planNumbers.includes(3) && planNumber === 3) {
    return 'bestChoice'
  }

  return 'default'
}

export function buildPresentation(
  item: ApiInstanceElement,
  planNumber: number,
  planNumbers: readonly number[],
): TariffPresentation {
  const flabelTags = decodeFlabelTags(readTagGroup(item.flabel))
  const terminals = parseTerminals(item.detail)

  return {
    planNumber,
    terminals,
    terminalIconVariant: resolveTerminalIconVariant(terminals),
    specsSummary: buildSpecsSummary(item.detail, terminals),
    features: buildFeatures(item.detail),
    tags: buildTags(flabelTags),
    variant: resolveCardVariant(planNumber, planNumbers),
  }
}

export function formatDatacenterLabel(name: string): string {
  return name.split('-')[0]?.split(',')[0]?.trim() ?? name
}
