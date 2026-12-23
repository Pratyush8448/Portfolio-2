import type { PointerEvent, ReactNode } from 'react'

export default function GlowCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`)
  }

  return (
    <div onPointerMove={move}
      className={`glow relative h-full overflow-hidden rounded-2xl border border-hairline bg-surface transition duration-300 hover:-translate-y-1 hover:border-brown motion-reduce:hover:translate-y-0 ${className}`}>
      {children}
    </div>
  )
}