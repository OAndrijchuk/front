import styles from './ApiErrorState.module.scss'

interface ApiErrorStateProps {
  message: string
  isRetrying?: boolean
  onRetry: () => void
}

export function ApiErrorState({
  message,
  isRetrying = false,
  onRetry,
}: ApiErrorStateProps) {
  return (
    <div className={styles.root} role="alert">
      <h2 className={styles.title}>Failed to load tariffs</h2>
      <p className={styles.message}>{message}</p>
      <button
        type="button"
        className={styles.retryButton}
        onClick={onRetry}
        disabled={isRetrying}
      >
        {isRetrying ? 'Retrying…' : 'Try again'}
      </button>
    </div>
  )
}
