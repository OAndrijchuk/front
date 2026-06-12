import { useEffect, useRef, useState } from 'react'
import type { RentPeriod, RentPeriodOption } from '../../features/forexTariffs/types'
import { formatRentPeriodLabel } from '../../features/forexTariffs/constants/periodLabels'
import { ReactComponent as CalendarSVG } from '../../assets/images/svg/calendar-date.svg'
import { ReactComponent as ChevronSVG } from '../../assets/images/svg/chevron-down.svg'
import styles from './RentPeriodSelect.module.scss'

interface RentPeriodSelectProps {
  periods: readonly RentPeriodOption[]
  value: RentPeriod
  onChange: (period: RentPeriod) => void
}

export function RentPeriodSelect({
  periods,
  value,
  onChange,
}: RentPeriodSelectProps) {
  const [isOpen, setIsOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    return () => document.removeEventListener('mousedown', handlePointerDown)
  }, [])

  return (
    <section className={styles.root} aria-label="Rent period" ref={rootRef}>
      <p className={styles.label}>Price per:</p>

      <div className={styles.control}>
        <button
          type="button"
          className={styles.trigger}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className={styles.value}>
            <CalendarSVG className={styles.calendarIcon} aria-hidden="true" />
            {formatRentPeriodLabel(value)}
          </span>
          <ChevronSVG
            className={isOpen ? styles.chevronOpen : styles.chevron}
            aria-hidden="true"
          />
        </button>

        {isOpen && (
          <ul className={styles.menu} role="listbox" aria-label="Rent periods">
            {periods.map((option) => (
              <li key={option.value} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={option.value === value}
                  className={styles.option}
                  onClick={() => {
                    onChange(option.value)
                    setIsOpen(false)
                  }}
                >
                  {option.label}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
