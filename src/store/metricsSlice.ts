import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface Metric {
  id: string
  name: string
  value: number
  /** 上一次的值，卡片上用来显示涨跌 */
  prevValue: number
  target: number
  unit: string
  /** 小数位 */
  decimals: number
  history: number[]
  /** 一次上报的增量，演示「上报一批数据」用 */
  step: number
  rule: string
}

export interface FeedEntry {
  id: number
  channel: string
  message: string
  delta: number
  at: number
}

const METRICS: Metric[] = [
  {
    id: 'stars',
    name: 'GitHub Stars',
    value: 1284,
    prevValue: 1260,
    target: 1500,
    unit: '★',
    decimals: 0,
    history: [1102, 1140, 1175, 1198, 1231, 1260, 1284],
    step: 46,
    rule: '超过 1500 或单次 +50 就响',
  },
  {
    id: 'users',
    name: '周活用户',
    value: 1086,
    prevValue: 1043,
    target: 1200,
    unit: '人',
    decimals: 0,
    history: [820, 884, 924, 968, 1002, 1043, 1086],
    step: 74,
    rule: '超过 1200 或单周 +80 就响',
  },
  {
    id: 'revenue',
    name: '月度营收',
    value: 3.6,
    prevValue: 3.4,
    target: 5,
    unit: '万',
    decimals: 1,
    history: [2.2, 2.5, 2.8, 3.0, 3.2, 3.4, 3.6],
    step: 0.3,
    rule: '超过 5 万或单次 +0.4 万就响',
  },
]

const CHANNELS = ['企业微信', '钉钉', '飞书', 'Slack', 'Telegram']

export const fmt = (value: number, decimals: number) =>
  decimals ? value.toFixed(decimals) : String(Math.round(value))

/** 模拟从后端拉取指标；接真实后端时把 setTimeout 换成 fetch 即可。 */
export const fetchMetrics = createAsyncThunk<Metric[], void>('metrics/fetch', async () => {
  await new Promise((resolve) => setTimeout(resolve, 500))
  return METRICS
})

interface MetricsState {
  items: Metric[]
  loading: boolean
  error: string | null
  feed: FeedEntry[]
  nextFeedId: number
  /** 本次上报是否越过了目标；由父组件读出来决定要不要敲锣 */
  lastGoalHit: { metricId: string; at: number } | null
  /** 演示区累计命中目标的次数 */
  goalHits: number
}

const initialState: MetricsState = {
  items: [],
  loading: false,
  error: null,
  feed: [],
  nextFeedId: 1,
  lastGoalHit: null,
  goalHits: 0,
}

function pushFeed(
  state: MetricsState,
  entry: Omit<FeedEntry, 'id' | 'at' | 'channel'>,
  channelIndex: number,
) {
  state.feed.unshift({
    ...entry,
    id: state.nextFeedId++,
    channel: CHANNELS[channelIndex % CHANNELS.length],
    at: Date.now(),
  })
  state.feed = state.feed.slice(0, 4)
}

const metricsSlice = createSlice({
  name: 'metrics',
  initialState,
  reducers: {
    /** 上报一批数据：值上涨、历史滚动、写入一条普通通知。 */
    reportMetric(state, action: PayloadAction<string>) {
      const item = state.items.find((m) => m.id === action.payload)
      if (!item) return
      item.prevValue = item.value
      item.value = +(item.value + item.step).toFixed(item.decimals + 1)
      item.history = [...item.history.slice(1), item.value]
      if (item.value >= item.target) {
        state.lastGoalHit = { metricId: item.id, at: Date.now() }
      }
    },
    /** 指标越过目标：写一条「听到锣响」的通知。 */
    goalNotice(state, action: PayloadAction<string>) {
      const item = state.items.find((m) => m.id === action.payload)
      if (!item) return
      pushFeed(
        state,
        {
          delta: item.step,
          message: `${item.name} 越过了目标 ${fmt(item.target, item.decimals)} ${item.unit}，团队听见了一声锣。`,
        },
        state.feed.length + 2,
      )
    },
    /** 普通上报：写一条「通知已发出」的消息。 */
    reportNotice(state, action: PayloadAction<{ metricId: string; delta: number }>) {
      const item = state.items.find((m) => m.id === action.payload.metricId)
      if (!item) return
      pushFeed(
        state,
        {
          delta: action.payload.delta,
          message: `${item.name} 上报 +${fmt(action.payload.delta, item.decimals)} ${item.unit}，通知已发出。`,
        },
        state.feed.length + 1,
      )
    },
    /** 演示区「敲一下锣」：写一条让指定指标 +1 的增长，并把命中的次数记下来。 */
    ringCelebrate(state, action: PayloadAction<string>) {
      const item = state.items.find((m) => m.id === action.payload)
      if (!item) return
      item.prevValue = item.value
      item.value = +(item.value + Math.max(item.step / 6, 1)).toFixed(item.decimals + 1)
      item.history = [...item.history.slice(1), item.value]
      state.goalHits += 1
    },
    /** 全部指标打乱重来：换个起点，演示可以反复玩。 */
    reshuffle(state) {
      state.items = state.items.map((m) => {
        const base = Math.max(1, Math.round(m.target * (0.55 + Math.random() * 0.35)))
        const ratio = m.value / Math.max(1, m.target)
        const start = Math.round(base * (ratio > 0.9 ? 0.8 : 0.7))
        return {
          ...m,
          value: start,
          prevValue: start,
          history: Array.from({ length: 7 }, (_, i) =>
            Math.round(start * (0.72 + i * 0.045 + Math.random() * 0.03)),
          ).map((v) => +v.toFixed(m.decimals + 1)),
        }
      })
      state.feed = []
      state.lastGoalHit = null
      state.goalHits = 0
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

export const { reportMetric, goalNotice, reportNotice, ringCelebrate, reshuffle } =
  metricsSlice.actions
export default metricsSlice.reducer
