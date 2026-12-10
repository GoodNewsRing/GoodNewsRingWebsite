const CELLS = [
  { num: '5', label: '可独立部署的服务', sub: '后端 / 控制台 / 两个靶场 / MCP' },
  { num: '53', label: '个 MCP 工具', sub: 'AI Agent 能直接操作平台' },
  { num: '10', label: '种通知渠道', sub: '企业微信到 Discord 全覆盖' },
  { num: '0', label: '个需要手写的后端', sub: '接进来就能开始上报' },
]

export default function Band() {
  return (
    <div className="gnr-band" aria-label="项目概览">
      {CELLS.map((c) => (
        <div className="gnr-band-cell" key={c.label}>
          <b>{c.num}</b>
          <span className="gnr-band-text">
            <span className="gnr-band-label">{c.label}</span>
            <span className="gnr-band-sub">{c.sub}</span>
          </span>
        </div>
      ))}
    </div>
  )
}
