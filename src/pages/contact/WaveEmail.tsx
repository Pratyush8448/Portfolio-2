import type { PointerEvent } from 'react'
import { useReducedMotion } from 'framer-motion'

// Letters near the cursor rise and turn orange
export default function WaveEmail({ email, onClick }: { email: string; onClick: () => void }) {
  const reduce = useReducedMotion()
  const [name, domain] = email.split('@')

  const paint = (button: HTMLButtonElement, x?: number, y?: number) => {
    button.querySelectorAll<HTMLElement>('[data-letter]').forEach((el) => {
      // offsetLeft/Top ignore the transform, so letters don't jitter
      const line = el.parentElement!.getBoundingClientRect()
      const cx = line.left + el.offsetLeft + el.offsetWidth / 2
      const cy = line.top + line.height / 2
      const near = x === undefined || y === undefined
        ? 0 : Math.max(0, 1 - Math.hypot(x - cx, y - cy) / 140)
      el.style.transform = `translateY(${-near * 0.2}em)`
      el.style.color = near ? `color-mix(in srgb, var(--accent) ${Math.round(near * 100)}%, var(--text))` : ''
    })
  }

  const move = (e: PointerEvent<HTMLButtonElement>) => {
    if (!reduce) paint(e.currentTarget, e.clientX, e.clientY)
  }

  const line = (text: string) => (
    <span aria-hidden="true" className="relative block whitespace-nowrap">
      {text.split('').map((letter, i) => (
        <span key={i} data-letter className="inline-block transition duration-200 ease-out">{letter}</span>
      ))}
    </span>
  )

  return (
    <button onClick={onClick} onPointerMove={move} onPointerLeave={(e) => paint(e.currentTarget)}
      onPointerUp={(e) => { if (e.pointerType === 'touch') paint(e.currentTarget) }}
      aria-label={`Copy email address ${email}`}
      className="block w-full cursor-copy text-left text-[clamp(1.75rem,8vw,6rem)] font-semibold leading-tight tracking-tight">
      {line(name)}
      {line(`@${domain}`)}
    </button>
  )
}