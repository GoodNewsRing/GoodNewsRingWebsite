/**
 * 从数据里推导「这次增长」的文案。
 *
 * 不用随机数：调用方把当前的敲击次数、命中目标的次数传进来，越往后话越递进，
 * 这样同一段体验重复点也不会每次跳变。
 */
export interface GrowthContext {
  /** 本次敲锣是第几次（累计） */
  strike: number
  /** 到目前为止命中目标的次数 */
  goalHits: number
  /** 当前看板上的全部指标 */
  metrics: { name: string; value: number; history: number[] }[]
}

/** 首屏铜锣的滚动文案。 */
export function gongLabel(strike: number): string {
  if (strike <= 0) return '等待下一次增长'
  const lines = [
    '这，就是一次增长。',
    '让团队听见的，每一下。',
    '数字动了，锣就响了。',
    '不错。再来一次？',
    '整个团队都听见了。',
  ]
  return lines[Math.min(strike - 1, lines.length - 1)]
}

/** 命中目标时的播报。目标是「越线」这件事本身，不吹具体某个指标。 */
export function celebrateMessage(goalHits: number): string {
  const lines = [
    '目标达成 · 这一声是为团队响的',
    '又一个目标越过线了',
    '记录刷新 · 全场欢呼一次',
    '今日份的好消息：+1',
  ]
  return lines[Math.max(0, goalHits - 1) % lines.length]
}

/** 挑出涨幅最大的指标（按最近两次历史值），用来生成一句「谁在涨」。 */
export function topMover(metrics: GrowthContext['metrics']): { name: string; pct: number } | null {
  let best: { name: string; pct: number } | null = null
  for (const m of metrics) {
    const h = m.history
    if (h.length < 2) continue
    const prev = h[h.length - 2]
    const curr = h[h.length - 1]
    if (prev <= 0) continue
    const pct = ((curr - prev) / prev) * 100
    if (!best || pct > best.pct) best = { name: m.name, pct }
  }
  return best
}
