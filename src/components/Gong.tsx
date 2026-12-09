import { useCallback, useEffect, useRef, useState } from 'react'
import { gongSound, noteFor } from '../audio/gong'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { strikeGong } from '../store/siteSlice'
import { gongLabel } from '../utils/copy'

/**
 * 首屏的铜锣。点击即敲：合成一声锣响、播放敲击动画、留下涟漪与飞溅的碎屑。
 * 声音受「音效」开关控制（Redux siteSlice.soundOn）。
 *
 * 「有意思」的部分：音高按五声音阶随敲击次数往上走；命中目标的次数会显示
 * 在锣沿上；连击够快会有「连击」提示。
 */
export default function Gong() {
  const dispatch = useAppDispatch()
  const soundOn = useAppSelector((s) => s.site.soundOn)
  const struck = useAppSelector((s) => s.site.gongStruck)
  const [ripples, setRipples] = useState<number[]>([])
  const [sparks, setSparks] = useState<{ id: number; angle: number; dist: number }[]>([])
  const [streak, setStreak] = useState(0)
  const rippleId = useRef(0)
  const sparkId = useRef(0)
  const lastStrikeAt = useRef(0)
  const streakTimer = useRef<number | null>(null)
  const hammerRef = useRef<SVGGElement>(null)
  const flashRef = useRef<SVGCircleElement>(null)

  const strike = useCallback(() => {
    gongSound(soundOn ? 'big' : 'muted', struck)
    dispatch(strikeGong())

    // 锤子：落下 → 弹起
    const hammer = hammerRef.current
    if (hammer) {
      hammer.style.transition = 'none'
      hammer.style.transform = 'rotate(26deg)'
      hammer.getBoundingClientRect()
      hammer.style.transition = 'transform .16s cubic-bezier(.4,0,.9,.4)'
      hammer.style.transform = 'rotate(-6deg)'
      window.setTimeout(() => {
        hammer.style.transition = 'transform .5s cubic-bezier(.2,.8,.2,1)'
        hammer.style.transform = 'rotate(0deg)'
      }, 170)
    }

    // 中心闪一下金
    const flash = flashRef.current
    if (flash) {
      flash.style.transition = 'opacity .08s'
      flash.style.opacity = '.85'
      window.setTimeout(() => {
        flash.style.transition = 'opacity .5s'
        flash.style.opacity = '0'
      }, 90)
    }

    // 涟漪
    const id = rippleId.current++
    setRipples((r) => [...r, id])
    window.setTimeout(() => setRipples((r) => r.filter((x) => x !== id)), 1600)

    // 飞溅的碎屑：每次 8 粒，角度均分并加一点抖动
    const base = Math.floor(Math.random() * 360)
    const batch = Array.from({ length: 8 }, (_, i) => ({
      id: sparkId.current++,
      angle: (base + i * 45 + Math.random() * 18) % 360,
      dist: 92 + Math.random() * 112,
    }))
    setSparks((s) => [...s, ...batch])
    window.setTimeout(
      () => setSparks((s) => s.filter((x) => !batch.some((b) => b.id === x.id))),
      900,
    )

    // 连击：1.2 秒内再敲一次就累加
    const now = clockNow()
    const gap = now - lastStrikeAt.current
    lastStrikeAt.current = now
    setStreak((prev) => (gap < 1200 ? prev + 1 : 0))
    if (streakTimer.current) window.clearTimeout(streakTimer.current)
    streakTimer.current = window.setTimeout(() => setStreak(0), 1600)
  }, [dispatch, soundOn, struck])

  // 键盘敲锣
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        strike()
      }
    }
    return () => window.removeEventListener('keydown', onKey)
  }, [strike])

  useEffect(
    () => () => {
      if (streakTimer.current) window.clearTimeout(streakTimer.current)
    },
    [],
  )

  return (
    <div className="gnr-gong">
      <p className="gnr-gong-label" aria-live="polite">
        {gongLabel(struck)}
      </p>

      {streak > 1 && (
        <p className="gnr-gong-streak" aria-hidden>
          {streak} 连击 · {noteFor(struck).name}
        </p>
      )}

      <svg viewBox="0 0 520 520" role="img" aria-label="铜锣">
        <defs>
          <radialGradient id="gnr-bronze" cx="38%" cy="34%" r="72%">
            <stop offset="0%" stopColor="#f0c27a" />
            <stop offset="34%" stopColor="#d39a3e" />
            <stop offset="62%" stopColor="#a86d22" />
            <stop offset="100%" stopColor="#6b4214" />
          </radialGradient>
          <radialGradient id="gnr-sheen" cx="30%" cy="26%" r="40%">
            <stop offset="0%" stopColor="rgba(255,246,220,.55)" />
            <stop offset="100%" stopColor="rgba(255,246,220,0)" />
          </radialGradient>
          <linearGradient id="gnr-hitflash" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(217,154,43,0)" />
            <stop offset="100%" stopColor="rgba(216,39,43,.35)" />
          </linearGradient>
        </defs>
        <circle cx="260" cy="260" r="252" fill="url(#gnr-bronze)" />
        <circle cx="260" cy="260" r="236" fill="none" stroke="rgba(62,34,8,.55)" strokeWidth="5" />
        {/* 锣沿上的一圈回纹刻线，纯装饰 */}
        {Array.from({ length: 24 }, (_, i) => {
          const a = (i / 24) * Math.PI * 2
          const x1 = 260 + Math.cos(a) * 224
          const y1 = 260 + Math.sin(a) * 224
          const x2 = 260 + Math.cos(a) * 214
          const y2 = 260 + Math.sin(a) * 214
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="rgba(255,236,196,.18)"
              strokeWidth="2"
            />
          )
        })}
        <circle cx="260" cy="260" r="206" fill="none" stroke="rgba(255,236,196,.28)" strokeWidth="2" />
        <circle ref={flashRef} cx="260" cy="260" r="132" fill="url(#gnr-hitflash)" opacity="0" />
        <circle cx="260" cy="260" r="118" fill="none" stroke="rgba(62,34,8,.4)" strokeWidth="3" />
        <circle cx="260" cy="260" r="72" fill="url(#gnr-bronze)" />
        <circle cx="260" cy="260" r="72" fill="none" stroke="rgba(255,236,196,.3)" strokeWidth="2" />
        <circle cx="260" cy="260" r="18" fill="#6b4214" />
        <ellipse
          cx="196"
          cy="172"
          rx="92"
          ry="60"
          fill="url(#gnr-sheen)"
          transform="rotate(-24 196 172)"
        />
        {/* 外层做待机轻摆（CSS 动画），内层做敲击（JS 直接改 transform），两者互不覆盖 */}
        <g className="gnr-hammer-idle">
          <g ref={hammerRef} className="gnr-hammer">
            <rect x="424" y="64" width="16" height="118" rx="7" fill="#3a2a1e" />
            <rect x="396" y="34" width="72" height="44" rx="8" fill="#e8dcc4" />
            <rect
              x="396"
              y="34"
              width="72"
              height="44"
              rx="8"
              fill="none"
              stroke="rgba(62,34,8,.35)"
              strokeWidth="2"
            />
          </g>
        </g>
        {ripples.map((id) => (
          <circle key={id} className="gnr-ripple" cx="260" cy="260" r="255" fill="none" />
        ))}
        {sparks.map((s) => {
          const rad = (s.angle * Math.PI) / 180
          return (
            <g
              key={s.id}
              className="gnr-spark"
              style={{
                ['--sx' as string]: `${Math.cos(rad) * s.dist}px`,
                ['--sy' as string]: `${Math.sin(rad) * s.dist}px`,
              }}
            >
              <circle cx="260" cy="260" r="3.5" fill="#ffd98a" />
            </g>
          )
        })}
      </svg>
      <button className="gnr-hit" type="button" aria-label="敲锣，播放一声锣响" onClick={strike} />
      <span className="gnr-gong-hint" aria-hidden>
        敲一下锣面
      </span>
    </div>
  )
}

/** 单调时钟，抽出来让「连击窗口」这类逻辑读起来更直白。 */
function clockNow() {
  return typeof performance !== 'undefined' ? performance.now() : Date.now()
}
