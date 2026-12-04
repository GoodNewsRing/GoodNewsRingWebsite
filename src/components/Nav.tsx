import { Button } from 'antd'
import { GithubOutlined, RocketOutlined } from '@ant-design/icons'

const REPO = 'https://github.com/GoodNewsRing/GoodNewsRing'

const LINKS = [
  { href: '#features', label: '功能' },
  { href: '#showcase', label: '演示' },
  { href: '#architecture', label: '架构' },
]

export default function Nav() {
  return (
    <nav className="gnr-nav">
      <a className="gnr-brand" href="#top">
        <span className="gnr-brand-mark" aria-hidden />
        捷音坊 <span style={{ opacity: 0.5, fontWeight: 500 }}>GoodNewsRing</span>
      </a>

      <div className="gnr-nav-links">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <Button
          icon={<GithubOutlined />}
          href={REPO}
          target="_blank"
          rel="noreferrer noopener"
          aria-label="在 GitHub 上查看源码"
        />
        <Button type="primary" icon={<RocketOutlined />} href="#features">
          了解它
        </Button>
      </div>
    </nav>
  )
}
