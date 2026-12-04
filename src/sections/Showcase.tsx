import { useEffect } from 'react'
import { Alert, Button, Empty, Spin } from 'antd'
import { MutedOutlined, ReloadOutlined, SoundOutlined } from '@ant-design/icons'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { fetchMetrics, ring, stopRinging } from '../store/metricsSlice'
import { setActiveMetric, toggleSound } from '../store/siteSlice'

export default function Showcase() {
  const dispatch = useAppDispatch()
  const { items, loading, error, ringing } = useAppSelector((s) => s.metrics)
  const activeMetric = useAppSelector((s) => s.site.activeMetric)
  const soundOn = useAppSelector((s) => s.site.soundOn)

  // 首次进入本区块时加载演示数据（thunk）
  useEffect(() => {
    if (items.length === 0 && !loading && !error) dispatch(fetchMetrics())
  }, [dispatch, items.length, loading, error])

  const active = items.find((m) => m.id === activeMetric) ?? items[0]

  const handleRing = () => {
    if (!active) return
    dispatch(ring(active.id))
    window.setTimeout(() => dispatch(stopRinging()), 1800)
  }

  return (
    <section className="gnr-section gnr-demo" id="showcase">
      <div className="gnr-wrap">
        <h2 className="gnr-section-title">
          你盯着数字，<em>它</em>盯着你的目标
        </h2>
        <p className="gnr-section-sub">
          下面是一个真实形态的指标面板。选一个指标，按一下「让它响」——
          这就是指标越过目标时，团队里会发生的事。
        </p>

        {error && <Alert type="error" message={error} showIcon style={{ marginBottom: 20 }} />}

        {loading ? (
          <div style={{ padding: '60px 0', textAlign: 'center' }}>
            <Spin size="large" /> <span style={{ marginLeft: 12 }}>正在拉取指标…</span>
          </div>
        ) : items.length === 0 ? (
          <Empty description="暂无指标" />
        ) : (
          <div className="gnr-demo-panel">
            <div className="gnr-metric-list">
              {items.map((m) => (
                <button
                  key={m.id}
                  className="gnr-metric"
                  data-active={m.id === active?.id}
                  data-ringing={ringing === m.id}
                  onClick={() => dispatch(setActiveMetric(m.id))}
                >
                  <span className="meta">
                    <span className="name">{m.name}</span>
                    <span className="sub">
                      目标 {m.target} {m.unit}
                    </span>
                  </span>
                  <span className="val">
                    {m.value} {m.unit}
                  </span>
                </button>
              ))}
            </div>

            <div className="gnr-chart">
              {active && (
                <>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: 17 }}>{active.name}</strong>
                      <Button
                        type={soundOn ? 'primary' : 'default'}
                        size="small"
                        icon={soundOn ? <SoundOutlined /> : <MutedOutlined />}
                        onClick={() => dispatch(toggleSound())}
                        aria-label="切换演示音效"
                      >
                        {soundOn ? '音效开' : '音效关'}
                      </Button>
                    </div>
                    <div className="bars">
                      {active.trend.map((v, i) => {
                        const max = Math.max(...active.trend)
                        return <b key={i} style={{ height: `${Math.max(8, (v / max) * 100)}%` }} />
                      })}
                    </div>
                  </div>
                  <div className="legend">
                    <span>近 7 期</span>
                    <span>
                      {active.value} / {active.target} {active.unit}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
                    <Button type="primary" onClick={handleRing}>
                      让它响
                    </Button>
                    <Button icon={<ReloadOutlined />} onClick={() => dispatch(fetchMetrics())}>
                      重新拉取
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
