const REPO = 'https://github.com/GoodNewsRing/GoodNewsRing'
const ORG = 'https://github.com/GoodNewsRing'

export default function Footer() {
  return (
    <footer className="gnr-footer" id="closing">
      <div className="gnr-wrap">
        <div>© {new Date().getFullYear()} 捷音坊 GoodNewsRing · Apache-2.0</div>
        <div style={{ display: 'flex', gap: 20 }}>
          <a href={REPO} target="_blank" rel="noreferrer noopener">
            源码
          </a>
          <a href={`${ORG}/GoodNewsRing#readme`} target="_blank" rel="noreferrer noopener">
            文档
          </a>
          <a href={`${REPO}/blob/main/SECURITY.md`} target="_blank" rel="noreferrer noopener">
            安全策略
          </a>
        </div>
      </div>
    </footer>
  )
}
