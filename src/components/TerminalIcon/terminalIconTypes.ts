export type TerminalIconVariant =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 13
  | 14
  | 15
  | 16

export type TerminalChartType = 'primary' | 'secondary' | 'tertiary'

export interface TerminalChartPlacement {
  type: TerminalChartType
  left: number
  top: number
}

const TERMINAL_ICON_VARIANTS: TerminalIconVariant[] = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16,
]

export function isTerminalIconVariant(value: number): value is TerminalIconVariant {
  return TERMINAL_ICON_VARIANTS.includes(value as TerminalIconVariant)
}

export function clampTerminalIconVariant(value: number): TerminalIconVariant {
  const rounded = Math.round(value)

  if (rounded < 1) {
    return 1
  }

  if (rounded > 16) {
    return 16
  }

  return rounded as TerminalIconVariant
}
