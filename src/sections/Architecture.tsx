const ROWS = [
    {
      name: 'ApiServer',
      desc: '指标、产品、团队、令牌、通知、定时任务。JSON 走 REST，实时走 WebSocket。',
      tech: 'Go · Gin · GORM · :58306',
    },
    {
      name: 'WebPage',
      desc: '看板、指标配置、告警、大屏、成员管理、API Token，全套控制台。',
      tech: 'React 18 · TS · AntD 5 · :58307',
    },
    {
      name: 'PullGoat',
      desc: '可拉取指标数据的靶场，用来验证 HTTP Pull 链路。',
      tech: 'Go · :58308',
    },
    {
      name: 'PushGoat',
      desc: '推送指标变化的靶场，演示实时上报。',
      tech: 'Go · :58309',
    },
    {
      name: 'AgentSkills',
      desc: '暴露平台能力的 MCP Server，stdio 接入 AI 客户端。',
      tech: 'Go · MCP · 53 个工具',
    },
]

export default function Architecture() {
  return (
    <section className="gnr-sec gnr-code" id="tai">
      <div className="gnr-wrap">
        <p className="gnr-kicker">
          <i aria-hidden />
          底座
        </p>
        <h2>这是一个能跑起来的完整产品，不是几张示意图。</h2>
        <p className="gnr-secsub">
          每个组件都是独立构建、独立发布的真实服务：镜像在 GitHub Container Registry，
          部署脚本负责拉取和滚动重启，单元测试覆盖了六类业务逻辑。
        </p>

        <div className="gnr-codewrap">
          <div className="gnr-code-txt">
            <p>
              后端是 Go + Gin + GORM + MySQL，前端是 React 18 + TypeScript + Ant Design 5。
              两个靶场服务是故意留了漏洞的练习场——PullGoat 提供可拉取的指标数据，PushGoat 模拟向外部推送——
              只用来验证采集链路，别放进真实网络。
            </p>
            <p>
              Agent Skills 是一个 MCP Server，把 53 个平台能力做成工具；接入支持 MCP 的客户端之后，
              AI 可以直接在建指标、配通知、查记录。
            </p>
          </div>
          <div className="gnr-arch" role="list">
            {ROWS.map((r) => (
              <div className="gnr-arow" role="listitem" key={r.name}>
                <span className="gnr-arow-name">
                  <span className="gnr-arow-lamp" aria-hidden />
                  {r.name}
                </span>
                <span className="gnr-arow-desc">{r.desc}</span>
                <span className="gnr-arow-tech">{r.tech}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
