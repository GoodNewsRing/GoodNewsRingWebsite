import { useState } from 'react'
import { Segmented } from 'antd'

type SnippetKey = 'curl' | 'ci' | 'agent'

const TABS: { key: SnippetKey; label: string }[] = [
  { key: 'curl', label: '命令行' },
  { key: 'ci', label: 'CI 流水线' },
  { key: 'agent', label: 'AI Agent' },
]

const TITLES: Record<SnippetKey, { title: string; hint: string }> = {
  curl: { title: '用 curl 上报一次', hint: '把 <token> 换成用户级或指标级 API Token' },
  ci: { title: '在 CI 里接上', hint: '密钥走 GitHub Secrets，不要写进仓库' },
  agent: { title: '把 AI Agent 接进来', hint: 'stdio 启动，配好地址和 Token 就能用' },
}

function highlight(code: string) {
  return code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/(".*?")/g, '<span class="gnr-c-str">$1</span>')
    .replace(/(#.*?\n|\s#.*$)/g, '<span class="gnr-c-com">$1</span>')
    .replace(/\b(curl|POST|GET|jobs|runs-on|steps|run|command|env)\b/g, '<span class="gnr-c-key">$1</span>')
}

const SNIPPETS: Record<SnippetKey, string> = {
  curl: `# 一条上报：指标 id 换成你的，token 是用户级 / 指标级 API Token
curl -X POST https://api.goodnewsring.online/api/metrics/<id>/report \\
  -H "Authorization: Bearer <token>" \\
  -H "Content-Type: application/json" \\
  -d '{"value": 1284, "message": "来自 CI"}'

# 值越过目标或触发条件，通知渠道就收到一条消息
`,
  ci: `# 每次部署后把 Stars 上报一次，涨了就响
jobs:
  celebrate:
    runs-on: ubuntu-latest
    steps:
      - run: |
          STARS=$(gh repo view --json stargazerCount -q .stargazerCount)
          curl -s -X POST "$GNR_API_URL/api/metrics/$GNR_METRIC_ID/report" \\
            -H "Authorization: Bearer $GNR_API_TOKEN" \\
            -H "Content-Type: application/json" \\
            -d "{\\"value\\": $STARS}"
`,
  agent: `# mcpServers 里加一段，AI Agent 就有了 53 个平台工具
"goodnewsring": {
  "command": "/path/to/mcp-server",
  "env": {
    "GNR_API_URL": "https://api.goodnewsring.online",
    "GNR_API_TOKEN": "<用户级 API Token>"
  }
}

# 然后就可以说：「查一下 Stars 这一周涨了多少，超过目标就发到企业微信」
`,
}

const NOTES = [
  {
    title: '三种粒度的 Token',
    text: '用户级管整个账户，产品级管一个产品，指标级只管一个数字。交给 CI 的凭证，权限可以收得很紧。',
  },
  {
    title: '自动采集',
    text: 'GitHub 仓库、任何可拉取的 HTTP 接口，都能挂到指标上，按固定间隔自动拉一次。',
  },
  {
    title: 'Webhook 直连',
    text: '指标 Webhook 地址不用改代码就能接上现有事件，哪怕是别的团队、别的系统发过来的。',
  },
]

export default function Integrate() {
  const [active, setActive] = useState<SnippetKey>('curl')
  const meta = TITLES[active]

  return (
    <section className="gnr-sec" id="jia">
      <div className="gnr-wrap">
        <p className="gnr-kicker">
          <i aria-hidden />
          接进来
        </p>
        <h2>
          <span>三行命令就能上报，</span>
          <span>剩下的交给平台。</span>
        </h2>
        <p className="gnr-secsub">
          任何能发 HTTP 请求的东西都能往指标里写数：一条 curl、一个 CI 步骤，
          或者把接口交给 AI Agent。值变了、越过线，提醒就按你配的规则自动发出去。
        </p>

        <div className="gnr-tabbed">
          <Segmented
            aria-label="接入示例"
            value={active}
            onChange={(value) => setActive(value as SnippetKey)}
            options={TABS.map((t) => ({ value: t.key, label: t.label }))}
            size="large"
          />
        </div>

        <div className="gnr-snippet-head">
          <b>{meta.title}</b>
          <small>{meta.hint}</small>
        </div>
        <pre
          className="gnr-snippet"
          id="gnr-snippet"
          tabIndex={0}
          role="tabpanel"
          aria-label={meta.title}
          dangerouslySetInnerHTML={{ __html: highlight(SNIPPETS[active]) }}
        />

        <div className="gnr-notes">
          {NOTES.map((note) => (
            <div className="gnr-note" key={note.text}>
              <em aria-hidden>·</em>
              <span>
                <b>{note.title}</b>
                {note.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
