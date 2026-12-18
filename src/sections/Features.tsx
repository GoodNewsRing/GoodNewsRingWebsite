const ENTRIES = [
  {
    seal: '板',
    title: '一个看板，接住所有增长',
    note: 'GitHub 只是入口之一',
    body: 'GitHub 星标、npm / PyPI / RubyGems 下载量、B 站粉丝、Gitee / GitLab Star，以及任何返回 JSON 的接口——接进同一个看板，涨了多少、距目标多远，一眼看清。',
  },
  {
    seal: '屏',
    title: '团队大屏',
    note: '免登录',
    body: '把看板挂到会议室电视上，链接直接发给团队，不用每个人登录。指标一跳，屏幕上实时推送。',
  },
  {
    seal: '响',
    title: '锣鼓提醒',
    note: '',
    body: '指标越过目标的那一刻，选好的音效自动响起；也可以上传自己的，或者直接用语音合成念出来。136 个内置音效，涨了庆祝、跌了闪红。',
  },
  {
    seal: '推',
    title: '38 个通知渠道',
    note: '',
    body: '企业微信、钉钉、飞书、Server酱、Bark、WebHook、邮件、Telegram、Slack、Discord、PagerDuty……部门在哪儿，消息就发到哪儿，每个渠道都显示可用性。',
  },
  {
    seal: '接',
    title: '上报接口与令牌',
    note: '',
    body: '用户级 / 产品级 / 指标级三种 API Token，加上指标 Webhook 与 GitHub Webhook。任何脚本、任何 CI 都能往指标里写数；配好一次，之后按你的规则自动响。',
  },
  {
    seal: '机',
    title: 'AI 助手',
    note: '解释与配置',
    body: '用一句话接一个数据源、改提醒阈值；某次没响，直接问它「为什么没响」，它拿事件判定明细来解释，而不是泛泛地回答。',
  },
  {
    seal: '器',
    title: 'MCP 机器人',
    note: '53 个工具',
    body: '把平台能力整套交给 AI Agent：建指标、拉数据、配通知、查记录。一句话，机器人就能把增长日报发出去。',
  },
]

export default function Features() {
  return (
    <section className="gnr-sec" id="neng">
      <div className="gnr-wrap">
        <p className="gnr-kicker">
          <i aria-hidden />
          能做什么
        </p>
        <h2>
          <span>一个数字的上涨，</span>
          <span>要变成团队听得见的事。</span>
        </h2>
        <p className="gnr-secsub">
          常规的指标工具把数字摆在你面前，看完就没有然后了。捷音坊多做了一步：
          增长发生的那一刻，把「正在发生什么」同时推到眼前和耳边。
        </p>
        <div className="gnr-entries">
          {ENTRIES.map((e) => (
            <article className="gnr-entry" key={e.title}>
              <span className="gnr-seal-sm" aria-hidden>
                {e.seal}
              </span>
              <div>
                <h3>
                  {e.title}
                  {e.note && <code>{e.note}</code>}
                </h3>
                <p>{e.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
