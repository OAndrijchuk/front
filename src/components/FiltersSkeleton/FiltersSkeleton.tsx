import { Skeleton } from '../Skeleton/Skeleton'
import styles from './FiltersSkeleton.module.scss'

export function FiltersSkeleton() {
  return (
    <div className={styles.root} aria-hidden="true" aria-label="Loading filters">
      <div className={styles.block}>
        <Skeleton width={88} height={14} radius="sm" />
        <div className={styles.track}>
          <Skeleton width={108} height={46} radius="pill" />
          <Skeleton width={132} height={46} radius="pill" />
          <Skeleton width={108} height={46} radius="pill" />
        </div>
      </div>

      <div className={styles.block}>
        <Skeleton width={72} height={14} radius="sm" />
        <Skeleton width={156} height={46} radius="pill" />
      </div>
    </div>
  )
}
