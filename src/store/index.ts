import { configureStore } from '@reduxjs/toolkit'
import site from './siteSlice'
import metrics from './metricsSlice'

export const store = configureStore({
  reducer: { site, metrics },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
