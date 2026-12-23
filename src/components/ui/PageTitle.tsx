import { motion } from 'framer-motion'
import { useLocation } from 'react-router'

export default function PageTitle({ children, intro }: { children: string; intro?: string }) {
  const first = useLocation().key === 'default'
  const rise = (delay: number) => ({
    initial: first ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <header>
      <h1 className="text-5xl font-semibold tracking-tight md:text-7xl">
        {children.split(' ').map((word, i) => (
          <span key={i}>
            <motion.span className="inline-block" {...rise(i * 0.08)}>{word}</motion.span>{' '}
          </span>
        ))}
      </h1>
      <motion.div aria-hidden="true" className="mt-6 h-1 w-16 origin-left rounded-full bg-accent"
        initial={first ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.6, delay: 0.2 }} />
      {intro && <motion.p className="mt-6 max-w-xl text-lg text-muted" {...rise(0.3)}>{intro}</motion.p>}
    </header>
  )
}