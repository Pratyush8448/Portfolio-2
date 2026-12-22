import { motion, useReducedMotion } from 'framer-motion'

export type Week = { date: string; count: number }[]

const shade = (count: number) => {
  const level = count === 0 ? 0 : count < 3 ? 35 : count < 6 ? 65 : 100
  return `color-mix(in srgb, var(--accent) ${level}%, var(--surface))`
}

export default function Heatmap({ title, weeks }: { title: string; weeks: Week[] }) {
  const reduce = useReducedMotion()

  return (
    <section className="mt-16">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <div role="img" aria-label={`${title}, last year`} className="mt-4 flex gap-1 overflow-x-auto pb-2">
        {weeks.map((week, i) => (
          <motion.div key={week[0].date} className="flex flex-col gap-1"
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.02 }}>
            {week.map((day) => (
              <span key={day.date} title={`${day.date}: ${day.count}`} className="h-3 w-3 shrink-0 rounded-sm" style={{ background: shade(day.count) }} />
            ))}
          </motion.div>
        ))}
      </div>
    </section>
  )
}