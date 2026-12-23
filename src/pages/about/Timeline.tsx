import { useRef } from 'react'
import { motion, useReducedMotion, useScroll } from 'framer-motion'
import type { TimelineItem } from '../../types'

export default function Timeline({ items }: { items: TimelineItem[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.6'] })

  return (
    <div ref={ref} className="relative mt-8">
      <span aria-hidden="true" className="absolute inset-y-0 left-1 w-px bg-hairline md:left-48" />
      <motion.span aria-hidden="true" className="absolute inset-y-0 left-1 w-px origin-top bg-accent md:left-48"
        style={{ scaleY: reduce ? 1 : scrollYProgress }} />
      <ol>
        {items.map((item) => (
          <motion.li key={item.title + item.period} className="relative py-8 pl-10 md:grid md:grid-cols-[12rem_1fr] md:pl-0"
            initial={reduce ? false : { opacity: 0.25 }} whileInView={{ opacity: 1 }}
            viewport={{ margin: '0px 0px -30% 0px', once: true }} transition={{ duration: 0.6 }}>
            <p className="font-mono text-sm text-brown md:text-xl md:pt-1">{item.period}</p>
            <motion.span aria-hidden="true" className="absolute left-0 top-10 size-[9px] rounded-full bg-accent ring-4 ring-bg md:left-[calc(12rem-4px)] md:top-11"
              initial={reduce ? false : { scale: 0 }} whileInView={{ scale: 1 }} viewport={{ margin: '0px 0px -30% 0px', once: true }} />
            <div className="md:pl-12">
              <h3 className="mt-2 text-2xl font-semibold tracking-tight md:mt-0 md:text-3xl">{item.title}</h3>
              <p className="mt-1 text-muted">{item.place}</p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}