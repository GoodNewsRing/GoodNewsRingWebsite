const ITEMS = [
  { name: 'ApiServer', port: 58306, desc: 'Golang + Gin + GORM + MySQL。指标、产品、团队、告警与上报 API 都在这里。', tech: 'Go · Gin · GORM' },
  { name: 'WebPage', port: 58307, desc: 'React 18 + TypeScript + Ant Design 5 的控制台。看板、告警配置、成员管理。', tech: 'React · TS · AntD' },
  { name: 'PullGoat', port: 58308, desc: '可拉取指标数据的模拟源，用来验证采集链路。', tech: 'Go' },
  { name: 'PushGoat', port: 58309, desc: '推送指标变化的模拟器，用来演示实时上报。', tech: 'Go' },
  { name: 'AgentSkills', desc: '把平台能力包装成 MCP Tools，让 AI Agent 直接操作指标。', tech: 'Go · MCP' },
]

export default function Architecture() {
  return (
    <section className="gnr-section" id="architecture">
      <div className="gnr-wrap">
        <h2 className="gnr-section-title">
          一套<em>真正能跑</em>的架构
        </h2>
        <p className="gnr-section-sub">
          不是演示页上的几张图。每个组件都是可独立构建、独立发布的真实服务，
          镜像发布在 GitHub Container Registry。
        </p>

        <div className="gnr-arch">
          {ITEMS.map((it) => (
            <div className="gnr-arch-item" key={it.name}>
              <h4>{it.name}</h4>
              <p>{it.desc}</p>
              <p style={{ marginTop: 10 }}>
                <code>{it.tech}</code>
                {it.port ? <code> · :{it.port}</code> : null}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
