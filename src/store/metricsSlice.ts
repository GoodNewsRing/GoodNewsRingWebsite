import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

/** 官网展示用的产品数据——真实环境里由 GoodNewsRingApiServer 提供 */
export interface Metric {
  id: string
  name: string
  value: number
  target: number
  unit: string
  trend: number[]
}

const METRICS: Metric[] = [
  { id: 'stars', name: 'GitHub Stars', value: 1284, target: 1500, unit: '★', trend: [120, 260, 410, 620, 880, 1080, 1284] },
  { id: 'users', name: '周活用户', value: 8642, target: 10000, unit: '人', trend: [2100, 3400, 4900, 6100, 7300, 8000, 8642] },
  { id: 'revenue', name: '月度营收', value: 42, target: 50, unit: '万元', trend: [8, 14, 21, 27, 33, 38, 42] },
]

/** 模拟一次「从后端拉取指标」的异步请求，演示 thunk 用法 */
export const fetchMetrics = createAsyncThunk<Metric[], void>(
  'metrics/fetch',
  async () => {
    await new Promise((r) => setTimeout(r, 700))
    return METRICS
  },
)

interface MetricsState {
  items: Metric[]
  loading: boolean
  error: string | null
  /** 最近一次「响铃」的指标 id，用来触发动画 */
  ringing: string | null
}

const initialState: MetricsState = {
  items: [],
  loading: false,
  error: null,
  ringing: null,
}

const metricsSlice = createSlice({
  name: 'metrics',
  initialState,
  reducers: {
    ring(state, action: { payload: string; type: string }) {
      state.ringing = action.payload
    },
    stopRinging(state) {
      state.ringing = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMetrics.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchMetrics.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchMetrics.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message ?? '加载失败'
      })
  },
})

export const { ring, stopRinging } = metricsSlice.actions
export default metricsSlice.reducer
