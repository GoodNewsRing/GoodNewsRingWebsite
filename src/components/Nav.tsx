import { useAppSelector } from '../store/hooks'
import type { SiteState } from '../store/siteSlice'

const REPO = 'https://github.com/GoodNewsRing'

const LINKS: { href: string; label: string; stage: SiteState['stage'] }[] = [
  { href: '#neng', label: '能做什么', stage: 'hero' },
  { href: '#shi', label: '试一试', stage: 'showcase' },
  { href: '#jia', label: '接进来', stage: 'closing' },
  { href: '#tai', label: '底座', stage: 'closing' },
]

export default function Nav() {
  const struck = useAppSelector((s) => s.site.gongStruck)
  const stage = useAppSelector((s) => s.site.stage)

  return (
    <header className="gnr-brandbar">
      <a className="gnr-brand" href="#top" aria-label="捷音坊首页">
        <span className="gnr-seal" aria-hidden>
          捷
        </span>
        <span className="gnr-brand-name">捷音坊</span>
        <span className="gnr-brand-en">GoodNewsRing</span>
        {struck > 0 && (
          <span className="gnr-brand-count" aria-live="polite">
            已敲 {struck} 次
          </span>
        )}
      </a>
      <nav className="gnr-nav" aria-label="页面分区">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} aria-current={stage === l.stage ? 'page' : undefined}>
            {l.label}
          </a>
        ))}
        <a className="gnr-nav-gh" href={REPO} target="_blank" rel="noopener noreferrer">
          GitHub <span aria-hidden>↗</span>
        </a>
      </nav>
    </header>
  )
}
