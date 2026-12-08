/**
 * 现场合成的锣声：正弦/三角波的泛音列 + 一段衰减噪声。
 * 不依赖任何音频文件，第一次播放时才创建 AudioContext（浏览器要求用户手势）。
 */
let ctx: AudioContext | null = null

function audio(): AudioContext | null {
  try {
    if (!ctx) ctx = new AudioContext()
    return ctx
  } catch {
    return null
  }
}

export type GongStrength = 'big' | 'small' | 'muted'

export function gongSound(strength: GongStrength) {
  if (strength === 'muted') return
  const c = audio()
  if (!c) return

  const t = c.currentTime
  const base = strength === 'big' ? 196 : 220
  const peak = strength === 'big' ? 0.42 : 0.26

  const master = c.createGain()
  master.gain.setValueAtTime(0, t)
  master.gain.linearRampToValueAtTime(peak, t + 0.012)
  master.gain.exponentialRampToValueAtTime(0.0001, t + 3.4)
  master.connect(c.destination)

  // 泛音列：越高的分音衰减越快、音量越低
  const partials = [1, 2.41, 3.83, 5.17, 7.06]
  partials.forEach((ratio, i) => {
    const osc = c.createOscillator()
    osc.type = i === 0 ? 'triangle' : 'sine'
    osc.frequency.setValueAtTime(base * ratio * (1 + 0.004 * i), t)
    const g = c.createGain()
    g.gain.setValueAtTime(1 / (i + 1), t)
    osc.connect(g)
    g.connect(master)
    osc.start(t)
    osc.stop(t + 3.6)
  })

  // 木槌敲击的瞬态：高压滤波后的短噪声
  const len = Math.floor(c.sampleRate * 0.14)
  const buffer = c.createBuffer(1, len, c.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3)
  const noise = c.createBufferSource()
  noise.buffer = buffer
  const hp = c.createBiquadFilter()
  hp.type = 'highpass'
  hp.frequency.value = 1400
  const ng = c.createGain()
  ng.gain.value = 0.2
  noise.connect(hp)
  hp.connect(ng)
  ng.connect(c.destination)
  noise.start(t)
}
