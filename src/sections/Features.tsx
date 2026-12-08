const ENTRIES = [
  {
    seal: '板',
    title: '指标看板',
    note: '',
    body: '一个产品一组指标，GitHub 星标、Fork、Issue、PR 自动同步，HTTP API 拉到的时间序列也放进来，涨了多少一眼看清。',
  },
  {
    seal: '屏',
    title: '团队大屏',
    note: '无登录也能看',
    body: '把看板挂到会议室电视上，链接直接发给团队，不用每个人登录。指标一跳，屏幕上实时推送。',
  },
  {
    seal: '响',
    title: '锣鼓提醒',
    note: '',
    body: '指标越过目标的那一刻触发音频提醒，可以选内置音效，也可以上传自己的，或者直接用语音合成念出来。',
  },
  {
    seal: '推',
    title: '十种通知渠道',
    note: '',
    body: '企业微信、钉钉、飞书、Server酱、WebHook、邮件、Telegram、Slack、Discord、浏览器推送；部门在哪儿，消息就发到哪儿。',
  },
  {
    seal: '接',
    title: '上报 API 与 Token',
    note: '',
    body: 'JWT、用户级 / 产品级 / 指标级三种 API Token、指标 Webhook、GitHub Webhook。任何脚本、任何 CI 都能往指标里写数。',
  },
  {
    seal: '机',
    title: 'MCP 机器人',
    note: '',
    body: '53 个 MCP 工具把平台能力交给 AI Agent：建指标、拉数据、配通知、查记录，用一句话就能让机器人把增长日报发出去。',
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
        <h2>它把一个数字的上涨，变成团队看得见、听得到的事。</h2>
        <p className="gnr-secsub">
          常规的指标工具把数字摆在你面前，看完就没有然后了。捷音坊多做了一步：增长发生的那一刻，
          把「正在发生什么」推到团队的眼前和耳边。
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
