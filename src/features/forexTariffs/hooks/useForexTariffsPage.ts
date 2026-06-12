import { useMemo } from 'react'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { setDatacenterId, setPeriod } from '../../forexFilters/forexFiltersSlice'
import { useGetPricelistQuery } from '../api/forexTariffsApi'
import { getQueryErrorMessage } from '../utils/getQueryErrorMessage'
import { selectForexTariffsView } from '../utils/parseApiResponse'

export function useForexTariffsPage() {
  const dispatch = useAppDispatch()
  const { datacenterId, period } = useAppSelector((state) => state.forexFilters)

  const {
    data: catalog,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useGetPricelistQuery()

  const viewModel = useMemo(() => {
    if (!catalog) {
      return null
    }

    return selectForexTariffsView(catalog, datacenterId, period)
  }, [catalog, datacenterId, period])

  const errorMessage = useMemo(
    () => (isError ? getQueryErrorMessage(error) : null),
    [error, isError],
  )

  return {
    catalog,
    viewModel,
    datacenterId,
    period,
    isLoading,
    isFetching,
    isError,
    errorMessage,
    refetch,
    setDatacenterId: (value: string) => dispatch(setDatacenterId(value)),
    setPeriod: (value: typeof period) => dispatch(setPeriod(value)),
  }
}
