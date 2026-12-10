const REPO = 'https://github.com/GoodNewsRing/GoodNewsRing'
const SITE_REPO = 'https://github.com/GoodNewsRing/GoodNewsRingWebsite'

export default function Footer() {
  return (
    <footer className="gnr-footer" id="closing">
      <div className="gnr-wrap">
        <div className="gnr-foot-top">
          <p className="gnr-foot-big">
            <span>把团队在乎的那个数字放上来，</span>
            <em>让它在涨的时候响一次。</em>
          </p>
          <div className="gnr-foot-actions">
            <a className="gnr-btn gnr-btn-primary" href={REPO} target="_blank" rel="noopener noreferrer">
              看源码 <span aria-hidden>↗</span>
            </a>
            <a className="gnr-foot-ghost" href="#top">
              回到顶部 <span aria-hidden>↑</span>
            </a>
          </div>
        </div>
        <div className="gnr-foot-bottom">
          <span>© {new Date().getFullYear()} 捷音坊 GoodNewsRing · Apache-2.0 许可</span>
          <span className="gnr-foot-links">
            <a href={REPO} target="_blank" rel="noopener noreferrer">
              源码
            </a>
            <a href={`${REPO}/blob/main/SECURITY.md`} target="_blank" rel="noopener noreferrer">
              安全策略
            </a>
            <a href={SITE_REPO} target="_blank" rel="noopener noreferrer">
              本站源码
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
