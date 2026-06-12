import { ApiErrorState } from '../../components/ApiErrorState/ApiErrorState'
import { DataCenterFilter } from '../../components/DataCenterFilter/DataCenterFilter'
import { FiltersSkeleton } from '../../components/FiltersSkeleton/FiltersSkeleton'
import { RentPeriodSelect } from '../../components/RentPeriodSelect/RentPeriodSelect'
import { TariffCard } from '../../components/TariffCard/TariffCard'
import { TariffGridSkeleton } from '../../components/TariffGridSkeleton/TariffGridSkeleton'
import { useForexTariffsPage } from '../../features/forexTariffs/hooks/useForexTariffsPage'
import styles from './ForexTariffsPage.module.scss'

export function ForexTariffsPage() {
  const {
    viewModel,
    datacenterId,
    period,
    isLoading,
    isFetching,
    isError,
    errorMessage,
    refetch,
    setDatacenterId,
    setPeriod,
  } = useForexTariffsPage()

  const showSkeleton = !viewModel && isLoading
  const showError = isError && !viewModel
  const showEmpty =
    !showSkeleton && !showError && (viewModel?.tariffs.length ?? 0) === 0
  const showGrid =
    !showSkeleton && !showError && (viewModel?.tariffs.length ?? 0) > 0

  return (
    <main className={styles.page}>
      <div className={styles.background} aria-hidden="true" />

      <div className={styles.content}>
        <header className={styles.header}>
          <h1 className={styles.title}>Buy Forex VPS plans</h1>

          {showSkeleton && <FiltersSkeleton />}

          {viewModel && !showSkeleton && (
            <div className={styles.filters}>
              <DataCenterFilter
                centers={viewModel.datacenters}
                value={datacenterId}
                onChange={setDatacenterId}
              />
              <RentPeriodSelect
                periods={viewModel.availablePeriods}
                value={period}
                onChange={setPeriod}
              />
            </div>
          )}
        </header>

        <section className={styles.cardsSection} aria-label="Forex VPS tariffs">
          {showSkeleton && <TariffGridSkeleton />}

          {showError && errorMessage && (
            <ApiErrorState
              message={errorMessage}
              isRetrying={isFetching}
              onRetry={() => {
                void refetch()
              }}
            />
          )}

          {showEmpty && (
            <p className={styles.status} role="status">
              No Forex plans are available for the selected data center.
            </p>
          )}

          {showGrid && viewModel && (
            <div className={styles.cardsGrid}>
              {viewModel.tariffs.map((tariff) => (
                <TariffCard key={tariff.keyvalue} tariff={tariff} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
