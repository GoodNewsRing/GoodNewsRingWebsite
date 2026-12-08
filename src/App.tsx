import { useEffect } from 'react'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import { theme } from './theme'
import { useAppDispatch, useAppSelector } from './store/hooks'
import { fetchMetrics } from './store/metricsSlice'
import { setStage, type Stage } from './store/siteSlice'
import Nav from './components/Nav'
import Hero from './sections/Hero'
import Band from './components/Band'
import Features from './sections/Features'
import Showcase from './sections/Showcase'
import Integrate from './sections/Integrate'
import Architecture from './sections/Architecture'
import Footer from './sections/Footer'

const STAGES: { id: string; stage: Stage }[] = [
  { id: 'top', stage: 'hero' },
  { id: 'shi', stage: 'showcase' },
  { id: 'closing', stage: 'closing' },
]

export default function App() {
  const dispatch = useAppDispatch()
  const items = useAppSelector((s) => s.metrics.items)
  const loading = useAppSelector((s) => s.metrics.loading)

  // 演示数据只在进入页面前拉一次（thunk）
  useEffect(() => {
    if (items.length === 0 && !loading) dispatch(fetchMetrics())
  }, [dispatch, items.length, loading])

  // 用 IntersectionObserver 标记当前区块，驱动导航高亮
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const match = STAGES.find((s) => s.id === entry.target.id)
          if (match) dispatch(setStage(match.stage))
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    STAGES.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [dispatch])

  return (
    <ConfigProvider locale={zhCN} theme={theme}>
      <Nav />
      <main>
        <Hero />
        <Band />
        <Features />
        <Showcase />
        <Integrate />
        <Architecture />
      </main>
      <Footer />
    </ConfigProvider>
  )
}
