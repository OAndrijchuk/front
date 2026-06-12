import { useEffect, useRef } from 'react'
import type { TariffSpecs } from '../../features/forexTariffs/types'
import { ReactComponent as EllipsisSVG } from '../../assets/images/svg/ellipsis-vertical.svg'
import styles from './SpecsDropdown.module.scss'

interface SpecsDropdownProps {
  specs: TariffSpecs
  isOpen: boolean
  onToggle: () => void
  onClose: () => void
}

export function SpecsDropdown({
  specs,
  isOpen,
  onToggle,
  onClose,
}: SpecsDropdownProps) {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) {
      return
    }

    function handlePointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        onClose()
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  return (
    <div className={styles.root} ref={rootRef}>
      <button
        type="button"
        className={styles.trigger}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="Show server specifications"
        onClick={onToggle}
      >
        <EllipsisSVG
          className={isOpen ? styles.triggerIconOpen : styles.triggerIconClosed}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <section className={styles.dropdown} aria-label="Server specifications">
          <dl className={styles.list}>
            <div className={styles.row}>
              <dt>CPU</dt>
              <dd>{specs.cpu}</dd>
            </div>
            <div className={styles.row}>
              <dt>Cores</dt>
              <dd>{specs.cores}</dd>
            </div>
            <div className={styles.row}>
              <dt>RAM</dt>
              <dd>{specs.ram}</dd>
            </div>
            <div className={styles.row}>
              <dt>NVMe</dt>
              <dd>{specs.nvme}</dd>
            </div>
            <div className={styles.row}>
              <dt>Speed</dt>
              <dd>{specs.speed}</dd>
            </div>
          </dl>
        </section>
      )}
    </div>
  )
}
