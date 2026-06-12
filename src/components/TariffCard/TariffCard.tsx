import { memo, useState } from 'react'
import type { ForexTariff } from '../../features/forexTariffs/types'
import {
  formatPrice,
  getPeriodUnitLabel,
} from '../../features/forexTariffs/utils/parseApiResponse'
import { ReactComponent as MonitorSVG } from '../../assets/images/svg/monitor.svg'
import { ReactComponent as QuestionSVG } from '../../assets/images/svg/question.svg'
import { ReactComponent as TickSVG } from '../../assets/images/svg/tick.svg'
import { ReactComponent as CardGlowIdleSVG } from '../../assets/images/svg/card-glow-idle.svg'
import { ReactComponent as CardGlowHoverSVG } from '../../assets/images/svg/card-glow-hover.svg'
import { TerminalIcon } from '../TerminalIcon/TerminalIcon'
import { SpecsDropdown } from '../SpecsDropdown/SpecsDropdown'
import { TariffBuyButton } from '../TariffBuyButton/TariffBuyButton'
import styles from './TariffCard.module.scss'

interface TariffCardProps {
  tariff: ForexTariff
}

export const TariffCard = memo(function TariffCard({ tariff }: TariffCardProps) {
  const [isSpecsOpen, setIsSpecsOpen] = useState(false)
  const { presentation } = tariff

  const cardClassName = [
    styles.card,
    isSpecsOpen && styles.cardSpecsOpen,
  ]
    .filter(Boolean)
    .join(' ')

  const headerClassName = [
    styles.header,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <article className={cardClassName}>
      {presentation.variant === 'bestChoice' && (
        <span className={styles.badge}>Best Choice</span>
      )}

      <CardGlowIdleSVG className={styles.glowIdle} aria-hidden="true" />
      <CardGlowHoverSVG className={styles.glowHover} aria-hidden="true" />

      <div className={styles.inner}>
        <header className={headerClassName}>
          <div className={styles.headerTop}>
            <div className={styles.titleBlock}>
              <h3 className={styles.title}>{tariff.name}</h3>
              <p className={styles.priceRow}>
                <span className={styles.price}>
                  {formatPrice(tariff.currency, tariff.price)}
                </span>
                <span className={styles.period}>
                  {getPeriodUnitLabel(tariff.period)}
                </span>
              </p>
            </div>

            <TerminalIcon variant={presentation.terminalIconVariant} />
          </div>

          <div className={styles.specsBar}>
            <p className={styles.specsSummary}>{presentation.specsSummary}</p>
            <SpecsDropdown
              specs={tariff.specs}
              isOpen={isSpecsOpen}
              onToggle={() => setIsSpecsOpen((open) => !open)}
              onClose={() => setIsSpecsOpen(false)}
            />
          </div>
        </header>

        <section className={styles.terminalsRow} aria-label="Terminals">
          <div className={styles.terminalsLabel}>
            <MonitorSVG className={styles.monitorIcon} />
            <span>Terminals</span>
          </div>
          <div className={styles.terminalsValue}>
            <span>{presentation.terminals}</span>
            <QuestionSVG className={styles.questionIcon} aria-hidden="true" />
          </div>
        </section>

        <section className={styles.section}>
          <h4 className={styles.sectionTitle}>ВОзможности</h4>
          <ul className={styles.featureList}>
            {presentation.features.map((feature) => (
              <li key={feature} className={styles.featureItem}>
                <span className={styles.tickWrap} aria-hidden="true">
                  <TickSVG className={styles.tickIcon} />
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section}>
          <h4 className={styles.sectionTitle}>Подходит для</h4>
          <ul className={styles.tagList}>
            {presentation.tags.map((tag) => (
              <li key={tag} className={styles.tag}>
                {tag}
              </li>
            ))}
          </ul>
        </section>

        <div className={styles.bottomBlock}>
          <TariffBuyButton />
        </div>
      </div>
    </article>
  )
})
