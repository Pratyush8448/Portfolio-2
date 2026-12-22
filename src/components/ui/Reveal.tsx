import { useEffect, useRef, type ReactNode } from 'react'
import { animate, inView, useReducedMotion } from 'framer-motion'

export default function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || reduce || el.getBoundingClientRect().top < window.innerHeight) return
    animate(el, { opacity: 0, y: 16 }, { duration: 0 })
    return inView(el, () => {
      animate(el, { opacity: 1, y: 0 }, { duration: 0.6, ease: [0.22, 1, 0.36, 1] })
    }, { amount: 0.2 })
  }, [reduce])

  return <div ref={ref}>{children}</div>
}