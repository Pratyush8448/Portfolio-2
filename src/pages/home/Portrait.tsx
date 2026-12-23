import { useEffect, useRef, useState } from 'react'

let played = false

export default function Portrait() {
  const ref = useRef<HTMLCanvasElement>(null)
  const [run, setRun] = useState(0)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    let frame = 0
    let stopped = false
    let theme: MutationObserver | undefined
    const img = new Image()
    img.src = '/portrait.png'

    img.onload = () => {
      if (stopped) return
      const width = canvas.clientWidth
      const height = Math.round((width * img.height) / img.width)
      const dpr = Math.min(window.devicePixelRatio, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.scale(dpr, dpr)

      const off = document.createElement('canvas')
      off.width = width
      off.height = height
      const offCtx = off.getContext('2d', { willReadFrequently: true })
      if (!offCtx) return
      offCtx.drawImage(img, 0, 0, width, height)
      const { data } = offCtx.getImageData(0, 0, width, height)

      const dots: { x: number; y: number; sx: number; sy: number; light: number; delay: number }[] = []
      for (let y = 0; y < height; y += 3) {
        for (let x = 0; x < width; x += 3) {
          const i = (y * width + x) * 4
          if (data[i + 3] <= 128) continue
          const light = (0.3 * data[i] + 0.59 * data[i + 1] + 0.11 * data[i + 2]) / 255
          dots.push({ x, y, light, sx: Math.random() * width, sy: Math.random() * height, delay: (y / height) * 0.35 + Math.random() * 0.15 })
        }
      }

      let t = 0
      const draw = () => {
        const root = getComputedStyle(document.documentElement)
        const text = root.getPropertyValue('--text')
        const accent = root.getPropertyValue('--accent')
        const isLight = document.documentElement.dataset.theme === 'light'
        ctx.clearRect(0, 0, width, height)
        for (const d of dots) {
          const local = Math.min(Math.max((t - d.delay) / 0.5, 0), 1)
          const e = 1 - (1 - local) ** 4
          const tone = isLight ? 1 - d.light : Math.min((d.light * 1.5) ** 1.2, 1)
          ctx.fillStyle = e > 0.92 ? text : accent
          const fade = Math.min(1, Math.max(0.15, (1 - d.y / height) * 2.2))
          ctx.globalAlpha = (0.18 + 0.82 * tone) * (0.25 + 0.75 * e) * fade
          ctx.fillRect(d.sx + (d.x - d.sx) * e, d.sy + (d.y - d.sy) * e, 2, 2)
        }
      }

      theme = new MutationObserver(draw)
      theme.observe(document.documentElement, { attributeFilter: ['data-theme'] })

      if (played || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        t = 1
        draw()
        return
      }
      const start = performance.now()
      const tick = (now: number) => {
        t = Math.min(Math.max((now - start) / 2200, 0), 1)
        draw()
        if (t < 1) frame = requestAnimationFrame(tick)
        else played = true
      }
      frame = requestAnimationFrame(tick)
    }

    return () => {
      stopped = true
      cancelAnimationFrame(frame)
      theme?.disconnect()
    }
  }, [run])

  return (
    <canvas ref={ref} role="img" aria-label="Portrait of Pratyush made of dots"
      onClick={() => { played = false; setRun((n) => n + 1) }}
      className="mx-auto aspect-[755/780] w-full max-w-[500px] cursor-pointer" />
  )
}