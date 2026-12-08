import { useEffect } from 'react'
import { gongSound } from '../audio/gong'
import { fmt, goalNotice, reportMetric, reportNotice } from '../store/metricsSlice'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { ring, setActiveMetric, toggleSound } from '../store/siteSlice'

const CHART_W = 560
const CHART_H = 190
const PAD = 22

export default function Showcase() {
  const dispatch = useAppDispatch()
  const { items, feed, lastGoalHit, loading } = useAppSelector((s) => s.metrics)
  const { activeMetric, soundOn } = useAppSelector((s) => s.site)

  const active = items.find((m) => m.id === activeMetric) ?? items[0]

  // 值越过目标时敲一次锣：声音 + 状态 + 通知
  useEffect(() => {
    if (!lastGoalHit) return
    dispatch(ring())
    if (soundOn) gongSound('small')
    dispatch(goalNotice(lastGoalHit.metricId))
    // 只对新的越线事件反应一次；soundOn 变化不应重放旧事件。
  }, [lastGoalHit, dispatch]) // eslint-disable-line react-hooks/exhaustive-deps

  const handleReport = () => {
    if (!active) return
    // 先记下本次的增量，再动状态；超过目标时由 metricsSlice 标记 lastGoalHit，
    // 下面的 effect 会负责敲锣。
    const delta = active.step
    dispatch(reportMetric(active.id))
    if (active.value + delta < active.target) {
      dispatch(reportNotice({ metricId: active.id, delta }))
    }
  }

  const handleRing = () => {
    if (!active) return
    dispatch(ring())
    dispatch(goalNotice(active.id))
    if (soundOn) gongSound('small')
  }

  const maxValue = active ? Math.max(...active.history) * 1.12 : 1
  const goalY = active
    ? CHART_H - 12 - Math.min(CHART_H - 24, (active.target / maxValue) * (CHART_H - 24))
    : CHART_H - 12
  const barW = active
    ? (CHART_W - PAD * 2 - (active.history.length - 1) * 10) / active.history.length
    : 0
  const pct = active ? Math.min(100, Math.round((active.value / active.target) * 100)) : 0

  return (
    <section className="gnr-sec gnr-demo" id="shi">
      <div className="gnr-wrap">
        <p className="gnr-kicker gnr-kicker-light">
          <i aria-hidden />
          试一试
        </p>
        <h2>三个指标，一块大屏，一次锣响。</h2>
        <p className="gnr-secsub">
          下面这个面板和真实看板是同一套逻辑：上报一次数据，值动一次；值越过目标或触发条件，就响一次。
          先按「上报一批数据」。
        </p>

        {loading || !active ? (
          <p className="gnr-demo-loading">正在拉取指标…</p>
        ) : (
          <div className="gnr-console">
            <div className="gnr-metric-list" aria-label="指标列表">
              {items.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`gnr-mcard${m.id === active.id ? ' gnr-mcard-sel' : ''}`}
                  aria-pressed={m.id === active.id}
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
                  </span>
                  <span
                    className="gnr-mcard-bar"
                    style={{ ['--v' as string]: Math.max(0.02, Math.min(1, m.value / m.target)) }}
                  />
                </button>
              ))}
            </div>

            <div className="gnr-panel">
              <div className="gnr-panel-head">
                <div>
                  <b>{active.name}</b>
                  <small>
                    最近 7 次上报 · 目标 {fmt(active.target, active.decimals)} {active.unit}
                  </small>
                </div>
                <button
                  type="button"
                  className={`gnr-toggle${soundOn ? ' gnr-toggle-on' : ''}`}
                  aria-pressed={soundOn}
                  onClick={() => dispatch(toggleSound())}
                >
                  <span className="gnr-toggle-dot" aria-hidden />
                  {soundOn ? '提示音开' : '提示音关'}
                </button>
              </div>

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
              </svg>

              <div className="gnr-goalseg">
                <span>
                  距目标还有 <b>{fmt(Math.max(0, active.target - active.value), active.decimals)} {active.unit}</b>
                </span>
                <span className="gnr-goal-track" aria-hidden>
                  <span className="gnr-goal-fill" style={{ width: `${pct}%` }} />
                </span>
                <span>{pct}%</span>
              </div>

              <div className="gnr-controls">
                <button type="button" className="gnr-btn2 gnr-btn2-solid" onClick={handleReport}>
                  上报一批数据
                </button>
                <button type="button" className="gnr-btn2" onClick={handleRing}>
                  敲一下锣
                </button>
              </div>

              <p className="gnr-formula">
                判断规则：<code>{active.rule}</code>，当前 {fmt(active.value, active.decimals)} {active.unit}。
              </p>

              <div className="gnr-feed" aria-label="最近通知">
                <div className="gnr-feed-head">
                  <span>最近通知</span>
                  <span>{feed.length ? String(feed.length) : '还没有'}</span>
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
