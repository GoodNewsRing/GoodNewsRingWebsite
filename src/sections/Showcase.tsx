import { useCallback, useEffect, useRef, useState } from 'react'
import { gongSound } from '../audio/gong'
import { fmt, goalNotice, reportMetric, reportNotice, ringCelebrate, reshuffle } from '../store/metricsSlice'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { ring, setActiveMetric, toggleSound } from '../store/siteSlice'
import { celebrateMessage, topMover } from '../utils/copy'

const CHART_W = 560
const CHART_H = 190
const PAD = 22
const LIVE_BEAT = 3200

function pctChange(value: number, prev: number) {
  if (prev <= 0) return 0
  return ((value - prev) / prev) * 100
}

export default function Showcase() {
  const dispatch = useAppDispatch()
  const { items, feed, lastGoalHit, loading, goalHits } = useAppSelector((s) => s.metrics)
  const { activeMetric, soundOn } = useAppSelector((s) => s.site)

  const active = items.find((m) => m.id === activeMetric) ?? items[0]

  const [view, setView] = useState<'board' | 'rank'>('board')
  const [live, setLive] = useState(false)
  const [banner, setBanner] = useState<string | null>(null)
  const bannerTimer = useRef<number | null>(null)

  const celebrate = useCallback(
    (text: string) => {
      setBanner(text)
      if (bannerTimer.current) window.clearTimeout(bannerTimer.current)
      bannerTimer.current = window.setTimeout(() => setBanner(null), 2600)
    },
    [],
  )

  // 值越过目标时敲一次锣：声音 + 状态 + 通知 + 一条庆祝横幅
  useEffect(() => {
    if (!lastGoalHit) return
    dispatch(ring())
    if (soundOn) gongSound('small')
    dispatch(goalNotice(lastGoalHit.metricId))
    celebrate(celebrateMessage(goalHits + 1))
    // 只对新的越线事件反应一次；soundOn / goalHits 变化不应重放旧事件。
  }, [lastGoalHit, dispatch]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleReport = () => {
    if (!active) return
    // 先记下本次的增量，再动状态；超过目标时由 metricsSlice 标记 lastGoalHit，
    // 上面的 effect 会负责敲锣。
    const delta = active.step
    dispatch(reportMetric(active.id))
    if (active.value + delta < active.target) {
      dispatch(reportNotice({ metricId: active.id, delta }))
    }
  }

  const handleRing = () => {
    if (!active) return
    const mover = topMover(items)
    dispatch(ringCelebrate(active.id))
    dispatch(ring())
    dispatch(goalNotice(active.id))
    if (soundOn) gongSound('small')
    celebrate(
      mover && mover.name === active.name
        ? `${active.name} +${mover.pct.toFixed(0)}%，它就是这轮涨得最快的那个`
        : mover && mover.pct > 0
          ? `这轮涨得最快的是「${mover.name}」 +${mover.pct.toFixed(0)}%`
          : '这一声，为还没到来的目标',
    )
  }

  // 键盘：空格上报、R 敲锣、S 换一批数据
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null
      if (el && /input|textarea|select/i.test(el.tagName)) return
      if (e.key === ' ') {
        e.preventDefault()
        handleReport()
      } else if (e.key.toLowerCase() === 'r') {
        handleRing()
      } else if (e.key.toLowerCase() === 's') {
        dispatch(reshuffle())
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // 依赖的是「当前」active / items；用 ref 之外的方式绕开，重挂监听开销可忽略。
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, items, soundOn])

  // 实时模式：每 3.2 秒自动上报一次，像大屏在跑
  useEffect(() => {
    if (!live) return
    const timer = window.setInterval(() => {
      if (!active) return
      dispatch(reportMetric(active.id))
      if (active.value + active.step < active.target) {
        dispatch(reportNotice({ metricId: active.id, delta: active.step }))
      }
    }, LIVE_BEAT)
    return () => window.clearInterval(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live, active, dispatch])

  const maxValue = active ? Math.max(...active.history, active.target) * 1.08 : 1
  const goalY = active
    ? CHART_H - 12 - Math.min(CHART_H - 24, (active.target / maxValue) * (CHART_H - 24))
    : CHART_H - 12
  const barW = active
    ? (CHART_W - PAD * 2 - (active.history.length - 1) * 10) / active.history.length
    : 0
  const pct = active ? Math.min(100, Math.round((active.value / active.target) * 100)) : 0
  const delta = active ? pctChange(active.value, active.prevValue) : 0

  // 排行榜：把所有指标按相对目标完成度排序
  const ranking = [...items].sort((a, b) => b.value / b.target - a.value / a.target)

  return (
    <section className="gnr-sec gnr-demo" id="shi">
      <div className="gnr-wrap">
        <p className="gnr-kicker gnr-kicker-light">
          <i aria-hidden />
          试一试
        </p>
        <h2>
          <span>三个指标，一块大屏，</span>
          <span>一次锣响。</span>
        </h2>
        <p className="gnr-secsub">
          下面这个面板和真实看板是同一套逻辑：上报一次数据，值动一次；值越过目标或触发条件，就响一次。
          按空格上报、R 敲锣、S 换一批。
        </p>

        {banner && (
          <div className="gnr-banner" role="status">
            <span className="gnr-banner-seal" aria-hidden>
              响
            </span>
            {banner}
          </div>
        )}

        {loading || !active ? (
          <p className="gnr-demo-loading">正在拉取指标…</p>
        ) : (
          <div className="gnr-console">
            <div className="gnr-metric-list" aria-label="指标列表">
              {items.map((m) => {
                const move = pctChange(m.value, m.prevValue)
                const isActive = m.id === active.id
                return (
                  <button
                    key={m.id}
                    type="button"
                    className={`gnr-mcard${isActive ? ' gnr-mcard-sel' : ''}`}
                    aria-pressed={isActive}
                    onClick={() => dispatch(setActiveMetric(m.id))}
                  >
                    <span className="gnr-mcard-top">
                      <b>{m.name}</b>
                      <span>
                        目标 {fmt(m.target, m.decimals)} {m.unit}
                      </span>
                    </span>
                    <span className="gnr-mcard-num">
                      {fmt(m.value, m.decimals)} <small>{m.unit}</small>
                      {Math.abs(move) >= 0.01 && (
                        <span
                          className={`gnr-mcard-move${move >= 0 ? ' is-up' : ' is-down'}`}
                          aria-label={move >= 0 ? '上涨' : '下跌'}
                        >
                          {move >= 0 ? '▲' : '▼'} {Math.abs(move).toFixed(0)}%
                        </span>
                      )}
                    </span>
                    <span
                      className="gnr-mcard-bar"
                      style={{ ['--v' as string]: Math.max(0.02, Math.min(1, m.value / m.target)) }}
                    />
                  </button>
                )
              })}
            </div>

            <div className="gnr-panel">
              <div className="gnr-panel-head">
                <div>
                  <b>{active.name}</b>
                  <small>
                    最近 7 次上报 · 目标 {fmt(active.target, active.decimals)} {active.unit}
                  </small>
                </div>
                <div className="gnr-panel-tools">
                  <button
                    type="button"
                    className={`gnr-toggle${soundOn ? ' gnr-toggle-on' : ''}`}
                    aria-pressed={soundOn}
                    onClick={() => dispatch(toggleSound())}
                  >
                    <span className="gnr-toggle-dot" aria-hidden />
                    {soundOn ? '提示音开' : '提示音关'}
                  </button>
                  <button
                    type="button"
                    className={`gnr-toggle${live ? ' gnr-toggle-on' : ''}`}
                    aria-pressed={live}
                    onClick={() => setLive((v) => !v)}
                  >
                    <span className={`gnr-live-dot${live ? ' is-on' : ''}`} aria-hidden />
                    {live ? '实时中' : '实时' }
                  </button>
                </div>
              </div>

              <div className="gnr-tabs">
                <button
                  type="button"
                  className={`gnr-tab${view === 'board' ? ' is-on' : ''}`}
                  onClick={() => setView('board')}
                >
                  看板
                </button>
                <button
                  type="button"
                  className={`gnr-tab${view === 'rank' ? ' is-on' : ''}`}
                  onClick={() => setView('rank')}
                >
                  打榜
                </button>
              </div>

              {view === 'rank' ? (
                <div className="gnr-rank" aria-label="指标完成度排行榜">
                  {ranking.map((m, i) => {
                    const ratio = Math.min(1, m.value / m.target)
                    const move = pctChange(m.value, m.prevValue)
                    return (
                      <div className={`gnr-rank-row${i === 0 ? ' is-top' : ''}`} key={m.id}>
                        <span className="gnr-rank-pos">{i + 1}</span>
                        <span className="gnr-rank-name">{m.name}</span>
                        <span className="gnr-rank-track" aria-hidden>
                          <span
                            className={`gnr-rank-fill${i === 0 ? ' is-top' : ''}`}
                            style={{ width: `${ratio * 100}%` }}
                          />
                        </span>
                        <span className="gnr-rank-pct">{Math.round(ratio * 100)}%</span>
                        <span className={`gnr-rank-move${move >= 0 ? ' is-up' : ' is-down'}`}>
                          {move >= 0 ? '+' : ''}
                          {move.toFixed(0)}%
                        </span>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <>
                  <svg
                    className="gnr-chart"
                    viewBox={`0 0 ${CHART_W} ${CHART_H}`}
                    role="img"
                    aria-label={`${active.name} 最近七次上报的柱状图`}
                  >
                    {active.history.map((v, i) => {
                      const h = Math.max(6, (v / maxValue) * (CHART_H - 24))
                      const last = i === active.history.length - 1
                      return (
                        <rect
                          key={i}
                          x={PAD + i * (barW + 10)}
                          y={CHART_H - 12 - h}
                          width={barW}
                          height={h}
                          rx={2}
                          className={
                            last
                              ? `gnr-bar-new${v >= active.target ? ' gnr-bar-new-on' : ''}`
                              : 'gnr-bar-old'
                          }
                        />
                      )
                    })}
                    <line
                      x1={PAD}
                      x2={CHART_W - PAD}
                      y1={goalY}
                      y2={goalY}
                      strokeDasharray="4 4"
                      className="gnr-goal-line-svg"
                    />
                    <text
                      x={CHART_W - PAD}
                      y={goalY - 5}
                      textAnchor="end"
                      className="gnr-goal-line-text"
                    >
                      目标 {fmt(active.target, active.decimals)}
                    </text>
                  </svg>

                  <div className="gnr-goalseg">
                    <span>
                      距目标还有{' '}
                      <b>
                        {fmt(Math.max(0, active.target - active.value), active.decimals)} {active.unit}
                      </b>
                    </span>
                    <span className="gnr-goal-track" aria-hidden>
                      <span className="gnr-goal-fill" style={{ width: `${pct}%` }} />
                    </span>
                    <span className={delta >= 0 ? 'gnr-up' : 'gnr-down'}>
                      {delta >= 0 ? '+' : ''}
                      {delta.toFixed(1)}%
                    </span>
                  </div>
                </>
              )}

              <div className="gnr-controls">
                <button type="button" className="gnr-btn2 gnr-btn2-solid" onClick={handleReport}>
                  上报一批数据 <kbd>空格</kbd>
                </button>
                <button type="button" className="gnr-btn2" onClick={handleRing}>
                  敲一下锣 <kbd>R</kbd>
                </button>
                <button type="button" className="gnr-btn2" onClick={() => dispatch(reshuffle())}>
                  换一批 <kbd>S</kbd>
                </button>
              </div>

              <p className="gnr-formula">
                判断规则：<code>{active.rule}</code>，当前 {fmt(active.value, active.decimals)} {active.unit}
                ，累计已响 {goalHits} 次。
              </p>

              <div className="gnr-feed" aria-label="最近通知">
                <div className="gnr-feed-head">
                  <span>最近通知</span>
                  <span>{feed.length ? `${feed.length} 条` : '还没有'}</span>
                </div>
                {feed.length === 0 ? (
                  <p className="gnr-feed-empty">还没有通知。上方按「上报一批数据」。</p>
                ) : (
                  feed.map((entry) => (
                    <div className="gnr-feed-item" key={entry.id}>
                      <div className="gnr-feed-meta">
                        <span>
                          {new Date(entry.at).toLocaleTimeString('zh-CN', { hour12: false })} ·{' '}
                          {entry.channel} · 通知已发送
                        </span>
                        <span>{entry.delta > 0 ? `+${entry.delta}` : ''}</span>
                      </div>
                      <p>{entry.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
