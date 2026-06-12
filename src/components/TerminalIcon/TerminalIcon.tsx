import { ReactComponent as TerminalPrimarySVG } from '../../assets/images/svg/terminal-chart-primary.svg'
import { ReactComponent as TerminalSecondarySVG } from '../../assets/images/svg/terminal-chart-secondary.svg'
import { ReactComponent as TerminalTertiarySVG } from '../../assets/images/svg/terminal-chart-tertiary.svg'
import { TERMINAL_ICON_LAYOUTS } from './terminalIconLayouts'
import styles from './TerminalIcon.module.scss'
import type { TerminalChartType, TerminalIconVariant } from './terminalIconTypes'

export type { TerminalIconVariant } from './terminalIconTypes'

interface TerminalIconProps {
  variant: TerminalIconVariant
}

const CHART_BY_TYPE = {
  primary: TerminalPrimarySVG,
  secondary: TerminalSecondarySVG,
  tertiary: TerminalTertiarySVG,
} satisfies Record<TerminalChartType, typeof TerminalPrimarySVG>

export function TerminalIcon({ variant }: TerminalIconProps) {
  const layout = TERMINAL_ICON_LAYOUTS[variant]

  return (
    <span className={styles.root} aria-hidden="true">
      {layout.map((chart, index) => {
        const ChartIcon = CHART_BY_TYPE[chart.type]

        return (
          <ChartIcon
            key={`${variant}-${index}`}
            className={styles.chart}
            style={{ left: `${chart.left}px`, top: `${chart.top}px` }}
          />
        )
      })}
    </span>
  )
}
