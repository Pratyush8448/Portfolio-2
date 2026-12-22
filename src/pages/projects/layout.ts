import { projects } from '../../data/projects'

const tags = projects.map((p) => new Set(p.tech.map((t) => t.toLowerCase().replace(/\s/g, ''))))

export function similarity(i: number, j: number) {
  const shared = [...tags[i]].filter((t) => tags[j].has(t)).length
  return shared / (tags[i].size + tags[j].size - shared)
}

export function positions() {
  const pts = projects.map((_, i) => {
    const a = (2 * Math.PI * i) / projects.length
    return { x: Math.cos(a), y: Math.sin(a) }
  })
  for (let step = 0; step < 300; step++) {
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[j].x - pts[i].x
        const dy = pts[j].y - pts[i].y
        const d = Math.hypot(dx, dy) || 0.001
        const f = ((d - (0.6 + 1.4 * (1 - similarity(i, j)))) / d) * 0.02
        pts[i].x += dx * f
        pts[i].y += dy * f
        pts[j].x -= dx * f
        pts[j].y -= dy * f
      }
    }
  }
  const xs = pts.map((p) => p.x)
  const ys = pts.map((p) => p.y)
  const scale = (v: number, all: number[]) =>
    12 + (76 * (v - Math.min(...all))) / (Math.max(...all) - Math.min(...all))
  return pts.map((p) => ({ x: scale(p.x, xs), y: scale(p.y, ys) }))
}