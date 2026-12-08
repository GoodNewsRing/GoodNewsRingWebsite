const CELLS = [
  { num: '5', label: '个可独立部署的服务' },
  { num: '53', label: '个 MCP 工具给 AI Agent 用' },
  { num: '10', label: '种通知渠道' },
  { num: '0', label: '个需要你手写的后端' },
]

export default function Band() {
  return (
    <div className="gnr-band" aria-label="项目概览">
      {CELLS.map((c) => (
        <div className="gnr-band-cell" key={c.label}>
          <b>{c.num}</b>
          <span>{c.label}</span>
        </div>
      ))}
    </div>
  )
}
