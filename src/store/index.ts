import { configureStore } from '@reduxjs/toolkit'
import site from './siteSlice'
import metrics from './metricsSlice'

export const store = configureStore({
  reducer: { site, metrics },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

/** 带类型标注的 selector/hook 辅助类型（react-redux v9 推荐显式注入） */
export interface ThunkExtra {}
export type { ThunkExtra as _ThunkExtra }
