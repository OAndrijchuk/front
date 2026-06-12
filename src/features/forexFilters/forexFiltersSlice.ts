import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { RentPeriod } from '../forexTariffs/types'

interface ForexFiltersState {
  datacenterId: string
  period: RentPeriod
}

const initialState: ForexFiltersState = {
  datacenterId: '17',
  period: '1',
}

const forexFiltersSlice = createSlice({
  name: 'forexFilters',
  initialState,
  reducers: {
    setDatacenterId: (state, action: PayloadAction<string>) => {
      state.datacenterId = action.payload
    },
    setPeriod: (state, action: PayloadAction<RentPeriod>) => {
      state.period = action.payload
    },
  },
})

export const { setDatacenterId, setPeriod } = forexFiltersSlice.actions
export const forexFiltersReducer = forexFiltersSlice.reducer
