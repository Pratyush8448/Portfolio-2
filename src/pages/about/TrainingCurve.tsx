import { motion, useReducedMotion } from 'framer-motion'

export default function TrainingCurve({ count }: { count: number }) {
  const reduce = useReducedMotion()
  const points = Array.from({ length: count }, (_, i) => ({
    x: 20 + (i * 560) / (count - 1),
    y: 180 - 160 * Math.exp(-i * 0.6),
  }))
  const path = points.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ')

  return (
    <svg viewBox="0 0 600 200" className="w-full" aria-hidden="true">
      <motion.path
        d={path} fill="none" stroke="var(--brown)" strokeWidth="2"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: reduce ? 0 : 1.6, ease: [0.22, 1, 0.36, 1] }}
      />
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="12" fill="var(--surface)" stroke="var(--accent)" />
          <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="12" fill="var(--text)">{i + 1}</text>
        </g>
      ))}
    </svg>
  )
}