import type { TerminalChartPlacement, TerminalIconVariant } from './terminalIconTypes'

const CHART_TYPES: TerminalChartPlacement['type'][] = [
  'primary',
  'secondary',
  'tertiary',
]

const FIGMA_LAYOUTS: Record<1 | 2 | 3 | 4 | 5 | 6, TerminalChartPlacement[]> = {
  1: [{ type: 'secondary', left: 23.25, top: 25 }],
  2: [
    { type: 'secondary', left: 31, top: 16 },
    { type: 'secondary', left: 15, top: 34 },
  ],
  3: [
    { type: 'primary', left: 14, top: 34 },
    { type: 'secondary', left: 33.22, top: 34 },
    { type: 'secondary', left: 23.75, top: 16 },
  ],
  4: [
    { type: 'primary', left: 33.47, top: 34 },
    { type: 'primary', left: 14, top: 16 },
    { type: 'secondary', left: 14.25, top: 34 },
    { type: 'secondary', left: 33, top: 16 },
  ],
  5: [
    { type: 'primary', left: 4, top: 15 },
    { type: 'primary', left: 23, top: 15 },
    { type: 'primary', left: 42, top: 15 },
    { type: 'secondary', left: 14.25, top: 34 },
    { type: 'secondary', left: 33.47, top: 34 },
  ],
  6: [
    { type: 'primary', left: 42.47, top: 35 },
    { type: 'primary', left: 23, top: 15 },
    { type: 'primary', left: 4, top: 15 },
    { type: 'secondary', left: 23.25, top: 35 },
    { type: 'secondary', left: 42, top: 15 },
    { type: 'tertiary', left: 4, top: 35 },
  ],
}

function buildGridLayout(count: number): TerminalChartPlacement[] {
  const columns = Math.ceil(Math.sqrt(count))
  const rows = Math.ceil(count / columns)
  const iconWidth = 17.53
  const iconHeight = 14.79
  const paddingX = 4
  const paddingY = 10
  const availableWidth = 64 - paddingX * 2 - iconWidth
  const availableHeight = 64 - paddingY * 2 - iconHeight
  const stepX = columns > 1 ? availableWidth / (columns - 1) : 0
  const stepY = rows > 1 ? availableHeight / (rows - 1) : 0

  return Array.from({ length: count }, (_, index) => {
    const row = Math.floor(index / columns)
    const column = index % columns

    return {
      type: CHART_TYPES[index % CHART_TYPES.length],
      left: paddingX + column * stepX,
      top: paddingY + row * stepY,
    }
  })
}

const DENSE_LAYOUTS = Object.fromEntries(
  Array.from({ length: 10 }, (_, offset) => {
    const variant = offset + 7
    return [variant, buildGridLayout(variant)]
  }),
) as Record<7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16, TerminalChartPlacement[]>

export const TERMINAL_ICON_LAYOUTS: Record<
  TerminalIconVariant,
  TerminalChartPlacement[]
> = {
  ...FIGMA_LAYOUTS,
  ...DENSE_LAYOUTS,
}
