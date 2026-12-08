import { useCallback, useEffect, useRef, useState } from 'react'
import { gongSound } from '../audio/gong'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { strikeGong } from '../store/siteSlice'

const LABELS = ['等待下一次增长', '这，就是一次增长。', '让团队听见的，每一下。', '数字动了，锣就响了。']

/**
 * 首屏的铜锣。点击即敲：合成一声锣响、播放敲击动画、留下涟漪。
 * 声音受「音效」开关控制（Redux siteSlice.soundOn）。
 */
export default function Gong() {
  const dispatch = useAppDispatch()
  const soundOn = useAppSelector((s) => s.site.soundOn)
  const struck = useAppSelector((s) => s.site.gongStruck)
  const [ripples, setRipples] = useState<number[]>([])
  const rippleId = useRef(0)
  const hammerRef = useRef<SVGGElement>(null)
  const flashRef = useRef<SVGCircleElement>(null)

  const strike = useCallback(() => {
    gongSound(soundOn ? 'big' : 'muted')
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
  }, [dispatch, soundOn])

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

  const label = LABELS[Math.min(struck, LABELS.length - 1)]

  return (
    <div className="gnr-gong">
      <p className="gnr-gong-label" aria-live="polite">
        {label}
      </p>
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
        {ripples.map((id) => (
          <circle
            key={id}
            className="gnr-ripple"
            cx="260"
            cy="260"
            r="255"
            fill="none"
          />
        ))}
      </svg>
      <button className="gnr-hit" type="button" aria-label="敲锣，播放一声锣响" onClick={strike} />
      <span className="gnr-gong-hint" aria-hidden>
        敲一下锣面
      </span>
    </div>
  )
}
