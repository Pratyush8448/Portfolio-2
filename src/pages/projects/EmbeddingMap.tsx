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
    <div className="relative h-[560px] rounded-2xl border border-hairline bg-surface">
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      {projects.map((p, i) => (
        <Link key={p.slug} to={`/projects/${p.slug}`}
          style={{ left: `${points[i].x}%`, top: `${points[i].y}%` }}
          className="group absolute flex w-36 -translate-x-1/2 -translate-y-1.5 flex-col items-center gap-2 text-center">
          <span className="h-3 w-3 rounded-full bg-brown group-hover:bg-accent group-focus-visible:bg-accent" />
          <span className="font-mono text-xs text-muted group-hover:text-text">{p.title}</span>
        </Link>
      ))}
    </div>
  )
}