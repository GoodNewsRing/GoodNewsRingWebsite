import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type Stage = 'hero' | 'showcase' | 'closing'

export interface SiteState {
  /** 页面当前阶段，用于导航高亮 */
  stage: Stage
  /** 首屏铜锣被敲的次数 */
  gongStruck: number
  /** 演示区选中的指标 id */
  activeMetric: string
  /** 演示区提示音开关 */
  soundOn: boolean
  /** 演示区最近一次敲锣发生的时间戳，驱动图标脉动 */
  lastRingAt: number
}

const initialState: SiteState = {
  stage: 'hero',
  gongStruck: 0,
  activeMetric: 'users',
  soundOn: true,
  lastRingAt: 0,
}

const siteSlice = createSlice({
  name: 'site',
  initialState,
  reducers: {
    setStage(state, action: PayloadAction<Stage>) {
      state.stage = action.payload
    },
    strikeGong(state) {
      state.gongStruck += 1
    },
    setActiveMetric(state, action: PayloadAction<string>) {
      state.activeMetric = action.payload
    },
    toggleSound(state) {
      state.soundOn = !state.soundOn
    },
    ring(state) {
      state.lastRingAt = Date.now()
    },
  },
})

export const { setStage, strikeGong, setActiveMetric, toggleSound, ring } = siteSlice.actions
export default siteSlice.reducer
