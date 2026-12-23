import { useEffect, useRef, useState } from 'react'
import { profile } from '../../data/profile'

let played = false
const PAD = 24

export default function ParticleName() {
  const [run, setRun] = useState(0)
  const boxRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const lossRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const box = boxRef.current
    const title = titleRef.current
    const canvas = canvasRef.current
    const loss = lossRef.current
    const bar = barRef.current
    const ctx = canvas?.getContext('2d', { willReadFrequently: true })
    if (!box || !title || !canvas || !loss || !bar || !ctx) return
    if (played || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    let stopped = false

    const progress = (value: number) => {
      loss.textContent = `loss ${(1 - value).toFixed(3)}`
      bar.style.transform = `scaleX(${value})`
    }
    const show = () => {
      stopped = true
      cancelAnimationFrame(frame)
      title.style.opacity = '1'
      canvas.style.opacity = '0'
      progress(1)
    }
    const finish = () => { played = true; show() }

    title.style.opacity = '0'
    canvas.style.opacity = '1'
    progress(0)
    window.addEventListener('pointerdown', finish)
    window.addEventListener('keydown', finish)

    document.fonts.ready.then(() => {
      if (stopped) return
      const { width, height } = box.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio, 2)
      canvas.width = (width + PAD * 2) * dpr
      canvas.height = (height + PAD * 2) * dpr
      ctx.setTransform(dpr, 0, 0, dpr, PAD * dpr, PAD * dpr)

      const style = getComputedStyle(title)
      ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
      ctx.letterSpacing = style.letterSpacing
      ctx.textBaseline = 'middle'
      title.querySelectorAll('span').forEach((s) => {
        ctx.fillText(s.textContent ?? '', s.offsetLeft, s.offsetTop + s.offsetHeight / 2)
      })

      const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const step = Math.round(3 * dpr)
      const dots: { x: number; y: number; sx: number; sy: number; swirl: number; delay: number }[] = []
      for (let py = 0; py < canvas.height; py += step) {
        for (let px = 0; px < canvas.width; px += step) {
          if (data[(py * canvas.width + px) * 4 + 3] <= 128) continue
          const x = px / dpr - PAD
          const y = py / dpr - PAD
          dots.push({
            x, y,
            sx: Math.random() * width,
            sy: Math.random() * height,
            swirl: (Math.random() - 0.5) * 120,
            delay: (x / width) * 0.35 + Math.random() * 0.15,
          })
        }
      }

      const root = getComputedStyle(document.documentElement)
      const text = root.getPropertyValue('--text')
      const accent = root.getPropertyValue('--accent')
      const start = performance.now()

      const tick = (now: number) => {
        const t = Math.min(Math.max((now - start) / 3000, 0), 1)
        let sum = 0
        ctx.clearRect(-PAD, -PAD, width + PAD * 2, height + PAD * 2)
        for (const d of dots) {
          const local = Math.min(Math.max((t - d.delay) / 0.5, 0), 1)
          const e = 1 - (1 - local) ** 4
          const bend = Math.sin(Math.PI * e) * d.swirl
          sum += e
          ctx.fillStyle = e > 0.92 ? text : accent
          ctx.globalAlpha = 0.25 + 0.75 * e
          ctx.fillRect(d.sx + (d.x - d.sx) * e + bend, d.sy + (d.y - d.sy) * e - bend, 2, 2)
        }
        progress(sum / dots.length)
        if (t < 1) frame = requestAnimationFrame(tick)
        else finish()
      }
      frame = requestAnimationFrame(tick)
    })

    return () => {
      show()
      window.removeEventListener('pointerdown', finish)
      window.removeEventListener('keydown', finish)
    }
  }, [run])

  const replay = () => { played = false; setRun((n) => n + 1) }

  return (
    <div className="relative">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: 'radial-gradient(60% 70% at 30% 45%, color-mix(in srgb, var(--accent) 14%, transparent), transparent 70%)' }} />
      <div ref={boxRef} className="relative">
        <h1 ref={titleRef} className="text-[clamp(48px,12vw,112px)] font-semibold leading-none tracking-tight transition-opacity duration-500">
          {profile.name.split(' ').map((word) => (
            <span key={word} className="block w-fit">{word} </span>
          ))}
        </h1>
        <canvas ref={canvasRef} aria-hidden="true"
          className="pointer-events-none absolute -left-6 -top-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)] transition-opacity duration-500" />
      </div>
      <div className="mt-6 flex items-center gap-4 font-mono text-sm text-brown">
        <span ref={lossRef} aria-hidden="true">loss 0.000</span>
        <span aria-hidden="true" className="h-px w-32 bg-hairline">
          <span ref={barRef} className="block h-full origin-left bg-accent" />
        </span>
        <button onClick={replay} className="text-muted hover:text-accent motion-reduce:hidden">replay</button>
      </div>
    </div>
  )
}