import {
  ApiOutlined,
  BellOutlined,
  DashboardOutlined,
  GithubOutlined,
  RobotOutlined,
  TeamOutlined,
} from '@ant-design/icons'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { toggleExplored } from '../store/siteSlice'

const FEATURES = [
  {
    id: 'metrics',
    icon: <DashboardOutlined />,
    title: '指标看板',
    body: '一个产品一组指标，实时刷新。谁在涨、涨了多少，一眼看见。',
  },
  {
    id: 'celebrate',
    icon: <BellOutlined />,
    title: '响铃庆祝',
    body: '指标越过目标的那一刻触发音频提醒——把好消息变成听得见的事件。',
  },
  {
    id: 'team',
    icon: <TeamOutlined />,
    title: '团队协作',
    body: '一个产品可以有多个成员。谁在关注哪个指标，谁该庆祝，清清楚楚。',
  },
  {
    id: 'github',
    icon: <GithubOutlined />,
    title: 'GitHub 集成',
    body: '用 GitHub 账号登录，自动同步仓库数据，Stars、Issue、PR 都能进指标。',
  },
  {
    id: 'api',
    icon: <ApiOutlined />,
    title: '上报 API',
    body: 'RESTful 接口 + API Token，任何脚本、任何 CI 都能往指标里写数。',
  },
  {
    id: 'agents',
    icon: <RobotOutlined />,
    title: 'Agent Skills',
    body: '平台能力全部暴露为 MCP Tools，AI Agent 可以直接操作指标与告警。',
  },
]

export default function Features() {
  const dispatch = useAppDispatch()
  const explored = useAppSelector((s) => s.site.explored)

  return (
    <section className="gnr-section" id="features">
      <div className="gnr-wrap">
        <h2 className="gnr-section-title">
          不只是<em>看板</em>，是团队的情绪开关
        </h2>
        <p className="gnr-section-sub">
          常规的指标工具把数字摆在你面前，然后就没有然后了。捷音坊多做了一件事：
          让好消息发生时，团队能一起知道。点开任意一张卡片，标记你在意的能力。
        </p>

        <div className="gnr-features">
          {FEATURES.map((f) => {
            const isExplored = explored.includes(f.id)
            return (
              <button
                key={f.id}
                className="gnr-feature"
                data-explored={isExplored}
                onClick={() => dispatch(toggleExplored(f.id))}
                aria-pressed={isExplored}
              >
                <span className="icon">{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
