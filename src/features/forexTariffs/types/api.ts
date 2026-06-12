/** Billmgr XML-to-JSON text node: `{ "$": "value" }` */
export interface BillmgrTextNode {
  readonly $: string
}

export interface BillmgrDatacenterValue extends BillmgrTextNode {
  readonly $img?: string
}

export interface ApiDatacenterMeta {
  readonly $id: string
  readonly $name: string
  readonly $sort: string
}

export interface ApiOrderButton {
  readonly $func: string
  readonly $immediately: string
  readonly $key: string
  readonly $name: string
  readonly $theme: string
  readonly $type: string
}

export interface ApiDetailItem {
  readonly name: BillmgrTextNode
  readonly value: BillmgrTextNode
}

export interface ApiPriceItem {
  readonly $special_price?: string
  readonly cost: BillmgrTextNode
  readonly currency: BillmgrTextNode
  readonly period: BillmgrTextNode
}

export interface ApiPricesBlock {
  readonly $key: string
  readonly price: ApiPriceItem | readonly ApiPriceItem[]
}

export interface ApiTitleTag extends BillmgrTextNode {
  readonly $background?: string
  readonly $color?: string
}

export interface ApiTagGroup {
  readonly tag: BillmgrTextNode | readonly BillmgrTextNode[]
}

export interface ApiInstanceElement {
  readonly buttons: {
    readonly button: ApiOrderButton
  }
  readonly datacenter: {
    readonly id: BillmgrTextNode
    readonly title: BillmgrTextNode
    readonly value: BillmgrDatacenterValue
  }
  readonly description: Record<string, never>
  readonly detail: readonly ApiDetailItem[]
  readonly fgroup_2: ApiTagGroup
  readonly flabel: ApiTagGroup
  readonly fperiod: ApiTagGroup
  readonly id: BillmgrTextNode
  readonly keyvalue: BillmgrTextNode
  readonly pricelist: BillmgrTextNode
  readonly prices: ApiPricesBlock
  readonly title: BillmgrTextNode
  readonly title_tag: ApiTitleTag
}

export interface ApiInstancesListSection {
  readonly $name: 'instances'
  readonly $total_count: string
  readonly elem: readonly ApiInstanceElement[]
}

export interface ApiGenericListSection {
  readonly $name: string
  readonly $total_count?: string
  readonly elem?: readonly ApiInstanceElement[]
}

export type ApiListSection = ApiInstancesListSection | ApiGenericListSection

export interface ApiTparams {
  readonly datacenter: BillmgrTextNode
  readonly func: BillmgrTextNode
  readonly lang: BillmgrTextNode
  readonly out: BillmgrTextNode
  readonly page: BillmgrTextNode
  readonly page_size: BillmgrTextNode
}

export interface ApiErrorBlock {
  readonly $lang: string
  readonly $object: string
  readonly $type: string
  readonly detail: BillmgrTextNode
  readonly msg: BillmgrTextNode
}

export interface PricelistDoc {
  readonly $binary?: string
  readonly $css?: string
  readonly $favicon?: string
  readonly $features?: string
  readonly $func?: string
  readonly $host?: string
  readonly $lang?: string
  readonly $localdir?: string
  readonly $logo?: string
  readonly $logolink?: string
  readonly $notify?: string
  readonly $send_telemetry?: string
  readonly $theme?: string
  readonly $themename?: string
  readonly datacenter?: BillmgrTextNode
  readonly datacenters?: readonly ApiDatacenterMeta[]
  readonly list?: readonly ApiListSection[]
  readonly tparams?: ApiTparams
  readonly error?: ApiErrorBlock
}

export interface PricelistResponse {
  readonly doc: PricelistDoc
}

export interface PricelistRequestPayload {
  readonly func: 'v2.instances.order.pricelist'
  readonly out: 'json'
  readonly lang: 'en'
  readonly page: number
  readonly page_size: number
  readonly datacenter: string
}
