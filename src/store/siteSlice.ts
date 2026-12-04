import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

/** 页面主视觉的阶段：开场 → 演示 → 收尾 */
export type Stage = 'hero' | 'showcase' | 'closing'

export interface SiteState {
  stage: Stage
  /** 用户点过的功能卡片 id，用来给「探索」进度上色 */
  explored: string[]
  /** 演示区当前选中的指标 */
  activeMetric: string | null
  /** 音频开关（官网本身不播声音，只是演示交互状态） */
  soundOn: boolean
}

const initialState: SiteState = {
  stage: 'hero',
  explored: [],
  activeMetric: null,
  soundOn: true,
}

const siteSlice = createSlice({
  name: 'site',
  initialState,
  reducers: {
    setStage(state, action: PayloadAction<Stage>) {
      state.stage = action.payload
    },
    toggleExplored(state, action: PayloadAction<string>) {
      const id = action.payload
      state.explored = state.explored.includes(id)
        ? state.explored.filter((x) => x !== id)
        : [...state.explored, id]
    },
    setActiveMetric(state, action: PayloadAction<string | null>) {
      state.activeMetric = action.payload
    },
    toggleSound(state) {
      state.soundOn = !state.soundOn
    },
  },
})

export const { setStage, toggleExplored, setActiveMetric, toggleSound } = siteSlice.actions
export default siteSlice.reducer
