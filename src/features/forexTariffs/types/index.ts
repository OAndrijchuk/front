import type { TerminalIconVariant } from '../../../components/TerminalIcon/terminalIconTypes'
import type { ApiInstanceElement } from './api'

export type {
  ApiDatacenterMeta,
  ApiDetailItem,
  ApiErrorBlock,
  ApiInstanceElement,
  ApiListSection,
  ApiOrderButton,
  ApiPriceItem,
  ApiPricesBlock,
  ApiTagGroup,
  ApiTitleTag,
  BillmgrDatacenterValue,
  BillmgrTextNode,
  PricelistDoc,
  PricelistRequestPayload,
  PricelistResponse,
} from './api'

export type RentPeriod = '-50' | '1' | '3' | '6' | '12'

export interface RentPeriodOption {
  value: RentPeriod
  label: string
}

export interface DataCenterOption {
  id: string
  label: string
  suffix: string
}

export interface TariffSpecs {
  cpu: string
  cores: string
  ram: string
  nvme: string
  speed: string
}

export interface TariffPresentation {
  planNumber: number
  terminals: number
  terminalIconVariant: TerminalIconVariant
  specsSummary: string
  features: string[]
  tags: string[]
  variant: 'default' | 'bestChoice' | 'premium'
}

export interface ForexTariff {
  id: string
  keyvalue: string
  planNumber: number
  name: string
  datacenterId: string
  datacenterSuffix: string
  currency: string
  price: number
  period: RentPeriod
  specs: TariffSpecs
  presentation: TariffPresentation
  orderFunc: string
}

export interface ForexTariffsViewModel {
  tariffs: ForexTariff[]
  datacenters: DataCenterOption[]
  availablePeriods: RentPeriodOption[]
}

export interface PricelistCatalog {
  readonly datacenters: DataCenterOption[]
  readonly availablePeriods: RentPeriodOption[]
  readonly forexInstances: readonly ApiInstanceElement[]
  readonly planNumbers: readonly number[]
}
