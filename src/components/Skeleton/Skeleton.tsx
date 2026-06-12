import type { CSSProperties } from 'react'
import styles from './Skeleton.module.scss'

type SkeletonRadius = 'sm' | 'md' | 'lg' | 'pill'

interface SkeletonProps {
  width?: string | number
  height?: string | number
  radius?: SkeletonRadius
  className?: string
  'aria-hidden'?: boolean
}

const RADIUS_CLASS: Record<SkeletonRadius, string> = {
  sm: styles.roundedSm,
  md: styles.roundedMd,
  lg: styles.roundedLg,
  pill: styles.roundedPill,
}

export function Skeleton({
  width = '100%',
  height = 16,
  radius = 'sm',
  className,
  'aria-hidden': ariaHidden = true,
}: SkeletonProps) {
  const style: CSSProperties = {
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height,
  }

  const classNames = [styles.block, RADIUS_CLASS[radius], className]
    .filter(Boolean)
    .join(' ')

  return (
    <span
      className={classNames}
      style={style}
      aria-hidden={ariaHidden}
    />
  )
}
