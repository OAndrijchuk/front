import { Skeleton } from '../Skeleton/Skeleton'
import styles from './TariffCardSkeleton.module.scss'

export function TariffCardSkeleton() {
  return (
    <article
      className={styles.card}
      aria-hidden="true"
      aria-label="Loading tariff card"
    >
      <div className={styles.header}>
        <div className={styles.headerTop}>
          <div className={styles.titleBlock}>
            <Skeleton width="70%" height={24} radius="sm" />
            <Skeleton width="55%" height={24} radius="sm" />
          </div>
          <Skeleton width={64} height={64} radius="md" />
        </div>
        <Skeleton width="100%" height={30} radius="pill" />
      </div>

      <div className={styles.body}>
        <Skeleton width="100%" height={36} radius="sm" />
        <Skeleton width="45%" height={12} radius="sm" />
        <Skeleton width="100%" height={52} radius="sm" />
        <Skeleton width="100%" height={52} radius="sm" />
        <Skeleton width="100%" height={52} radius="sm" />

        <div className={styles.bottomBlock}>
          <Skeleton width="40%" height={12} radius="sm" />
          <div className={styles.tagRow}>
            <Skeleton width={88} height={28} radius="sm" />
            <Skeleton width={104} height={28} radius="sm" />
            <Skeleton width={72} height={28} radius="sm" />
          </div>
          <Skeleton width="100%" height={52} radius="pill" />
        </div>
      </div>
    </article>
  )
}
