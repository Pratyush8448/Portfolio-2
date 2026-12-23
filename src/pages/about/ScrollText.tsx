import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1])
  const reduce = useReducedMotion()
  return <motion.span style={reduce ? undefined : { opacity }}>{children} </motion.span>
}

// Words light up one by one as you scroll
export default function ScrollText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.5'] })
  const words = text.split(' ')

  return (
    <p ref={ref} className="text-2xl font-medium leading-snug tracking-tight md:text-4xl lg:text-5xl lg:leading-tight">
      {words.map((word, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{word}</Word>
      ))}
    </p>
  )
}