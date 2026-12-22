import { useEffect, useRef } from 'react'
import { profile } from '../../data/profile'

let played = false

export default function ParticleName() {
  const boxRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const lossRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const box = boxRef.current
    const title = titleRef.current
    const canvas = canvasRef.current
    const loss = lossRef.current
    const ctx = canvas?.getContext('2d', { willReadFrequently: true })
    if (!box || !title || !canvas || !loss || !ctx) return
    if (played || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    let stopped = false

    const show = () => {
      stopped = true
      cancelAnimationFrame(frame)
      title.style.opacity = '1'
      canvas.style.opacity = '0'
      loss.textContent = 'loss 0.000'
    }
    const finish = () => { played = true; show() }

    title.style.opacity = '0'
    canvas.style.opacity = '1'
    window.addEventListener('pointerdown', finish)
    window.addEventListener('keydown', finish)

    document.fonts.ready.then(() => {
      if (stopped) return
      const { width, height } = box.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.scale(dpr, dpr)

      const style = getComputedStyle(title)
      ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
      ctx.letterSpacing = style.letterSpacing
      ctx.textBaseline = 'middle'
      title.querySelectorAll('span').forEach((s) => {
        ctx.fillText(s.textContent ?? '', s.offsetLeft, s.offsetTop + s.offsetHeight / 2)
      })

      const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const step = Math.round(3 * dpr)
      const dots: { x: number; y: number; sx: number; sy: number }[] = []
      for (let y = 0; y < canvas.height; y += step) {
        for (let x = 0; x < canvas.width; x += step) {
          if (data[(y * canvas.width + x) * 4 + 3] > 128) {
            dots.push({ x: x / dpr, y: y / dpr, sx: Math.random() * width, sy: Math.random() * height })
          }
        }
      }

      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text')
      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min(Math.max((now - start) / 1800, 0), 1)
        const e = 1 - (1 - t) ** 3
        ctx.clearRect(0, 0, width, height)
        for (const d of dots) ctx.fillRect(d.sx + (d.x - d.sx) * e, d.sy + (d.y - d.sy) * e, 2, 2)
        loss.textContent = `loss ${(1 - e).toFixed(3)}`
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
  }, [])

  return (
    <div>
      <div ref={boxRef} className="relative">
        <h1 ref={titleRef} className="text-[clamp(48px,12vw,112px)] font-semibold leading-none tracking-tight transition-opacity duration-300">
          {profile.name.split(' ').map((word) => (
            <span key={word} className="block w-fit">{word} </span>
          ))}
        </h1>
        <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300" />
      </div>
      <p ref={lossRef} aria-hidden="true" className="mt-4 font-mono text-sm text-brown">loss 0.000</p>
    </div>
  )
}