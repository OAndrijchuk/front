import type { DataCenterOption } from '../../features/forexTariffs/types'
import { ReactComponent as FlagPolandSVG } from '../../assets/images/svg/flag-poland.svg'
import { ReactComponent as FlagNetherlandsSVG } from '../../assets/images/svg/flag-netherlands.svg'
import { ReactComponent as FlagGermanySVG } from '../../assets/images/svg/flag-germany.svg'
import styles from './DataCenterFilter.module.scss'

interface DataCenterFilterProps {
  centers: readonly DataCenterOption[]
  value: string
  onChange: (datacenterId: string) => void
}

const FLAG_BY_ID: Record<string, typeof FlagPolandSVG> = {
  '12': FlagPolandSVG,
  '17': FlagNetherlandsSVG,
  '19': FlagGermanySVG,
}

export function DataCenterFilter({
  centers,
  value,
  onChange,
}: DataCenterFilterProps) {
  return (
    <section className={styles.root} aria-label="Data center filter">
      <p className={styles.label}>Data Center</p>
      <div className={styles.track} role="tablist" aria-label="Data centers">
        {centers.map((center) => {
          const FlagIcon = FLAG_BY_ID[center.id]
          const isActive = center.id === value

          return (
            <button
              key={center.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={isActive ? styles.buttonActive : styles.button}
              onClick={() => onChange(center.id)}
            >
              <FlagIcon className={styles.flag} aria-hidden="true" />
              <span>{center.label}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
