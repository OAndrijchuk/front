import { TariffCardSkeleton } from '../TariffCardSkeleton/TariffCardSkeleton'
import styles from './TariffGridSkeleton.module.scss'

interface TariffGridSkeletonProps {
  count?: number
}

export function TariffGridSkeleton({ count = 4 }: TariffGridSkeletonProps) {
  return (
    <div
      className={styles.grid}
      role="status"
      aria-live="polite"
      aria-label="Loading tariffs"
    >
      {Array.from({ length: count }, (_, index) => (
        <TariffCardSkeleton key={index} />
      ))}
    </div>
  )
}
