import Gong from '../components/Gong'

const REPO = 'https://github.com/GoodNewsRing/GoodNewsRing'

export default function Hero() {
  return (
    <section className="gnr-hero" id="top" aria-labelledby="hero-title">
      <div className="gnr-hero-copy">
        <p className="gnr-ribbon">指标一动 · 锣鼓就响</p>
        <h1 id="hero-title">
          <span>让每一个增长，</span>
          <span className="gnr-last">都有回声。</span>
        </h1>
        <p className="gnr-lede">
          捷音坊是给产品团队用的增长指标平台。把团队真正在乎的数字接进来——GitHub Stars、
          新增注册、营收流水——它们每往上涨一次，会议室的大屏就响一次，团队的通知渠道上
          同时落下一次提醒。
        </p>
        <p className="gnr-lede gnr-lede-small">
          GitHub 登录，就有一个团队看板；加一行 curl，CI 也能往指标里写数。
        </p>
        <div className="gnr-actions">
          <a className="gnr-btn gnr-btn-primary" href="#shi">
            敲一下试试
          </a>
          <a className="gnr-btn gnr-btn-ghost" href={REPO} target="_blank" rel="noopener noreferrer">
            看源码 <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
      <Gong />
    </section>
  )
}
