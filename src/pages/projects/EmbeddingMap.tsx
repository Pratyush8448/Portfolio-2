import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { projects } from '../../data/projects'
import { positions, similarity } from './layout'

const points = positions()

export default function EmbeddingMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const draw = () => {
      const { width, height } = canvas.getBoundingClientRect()
      const dpr = window.devicePixelRatio
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.scale(dpr, dpr)
      ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--brown')
      points.forEach((a, i) => {
        points.forEach((b, j) => {
          const s = similarity(i, j)
          if (j <= i || s < 0.15) return
          ctx.globalAlpha = Math.min(s * 1.5, 1)
          ctx.beginPath()
          ctx.moveTo((a.x / 100) * width, (a.y / 100) * height)
          ctx.lineTo((b.x / 100) * width, (b.y / 100) * height)
          ctx.stroke()
        })
      })
    }

    const resize = new ResizeObserver(draw)
    resize.observe(canvas)
    const theme = new MutationObserver(draw)
    theme.observe(document.documentElement, { attributeFilter: ['data-theme'] })
    return () => { resize.disconnect(); theme.disconnect() }
  }, [])

    return (
    <div className="relative h-[380px] rounded-2xl border border-hairline bg-surface md:h-[560px]">
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      {projects.map((p, i) => (
        <Link key={p.slug} to={`/projects/${p.slug}`} aria-label={p.title}
          style={{ left: `${points[i].x}%`, top: `${points[i].y}%` }}
          className="group absolute flex w-8 -translate-x-1/2 -translate-y-3 flex-col items-center gap-2 text-center md:w-36">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brown font-mono text-[10px] text-bg group-hover:bg-accent group-focus-visible:bg-accent">
            {i + 1}
          </span>
          <span className="hidden font-mono text-xs text-muted group-hover:text-text md:block">{p.title}</span>
        </Link>
      ))}
    </div>
  )

}