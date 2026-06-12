import { configureStore } from '@reduxjs/toolkit'
import { forexTariffsApi } from '../features/forexTariffs/api/forexTariffsApi'
import { forexFiltersReducer } from '../features/forexFilters/forexFiltersSlice'

export const store = configureStore({
  reducer: {
    forexFilters: forexFiltersReducer,
    [forexTariffsApi.reducerPath]: forexTariffsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(forexTariffsApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
