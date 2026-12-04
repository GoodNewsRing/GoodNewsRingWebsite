import { Button, Tag } from 'antd'
import { GithubOutlined, SoundOutlined } from '@ant-design/icons'

const REPO = 'https://github.com/GoodNewsRing/GoodNewsRing'

const CARDS = [
  { label: 'GitHub Stars', value: '1,284', spark: [3, 5, 4, 7, 8, 9, 11] },
  { label: '周活用户', value: '8,642', spark: [4, 5, 6, 7, 8, 9, 10] },
  { label: '月度营收', value: '¥42万', spark: [2, 3, 5, 6, 7, 8, 9] },
]

export default function Hero() {
  return (
    <section className="gnr-hero" id="top">
      <div className="gnr-hero-inner">
        <div>
          <Tag className="gnr-eyebrow" bordered={false} icon={<SoundOutlined />}>
            指标一动 · 锣鼓就响
          </Tag>

          <h1>
            让每一个<em>增长</em>
            <br />
            都被听见
          </h1>

          <p className="lede">
            捷音坊是一个给产品团队用的增长指标平台。你把真正在乎的数字放进来——
            注册、营收、Stars——它们每上涨一次，整个团队都会听见一声响。
          </p>

          <div className="gnr-hero-actions">
            <Button type="primary" size="large" href="#showcase">
              看它怎么响
            </Button>
            <Button size="large" icon={<GithubOutlined />} href={REPO} target="_blank" rel="noreferrer noopener">
              查看源码
            </Button>
          </div>
        </div>

        <div className="gnr-hero-cards" aria-hidden>
          {CARDS.map((c) => (
            <div className="gnr-hero-card" key={c.label}>
              <div className="row">
                <span className="label">{c.label}</span>
              </div>
              <div className="row">
                <span className="num">{c.value}</span>
                <span className="spark">
                  {c.spark.map((h, i) => (
                    <i key={i} style={{ height: `${h * 3}px` }} />
                  ))}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
