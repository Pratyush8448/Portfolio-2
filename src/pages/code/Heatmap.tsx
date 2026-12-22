import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export type Week = { date: string; count: number }[]

const color = (level: number) => `color-mix(in srgb, var(--accent) ${level}%, var(--hairline))`
const shade = (count: number) => color(count === 0 ? 0 : count < 3 ? 35 : count < 6 ? 65 : 100)
const month = (week: Week) =>
  new Date(week[0].date).toLocaleString('en-US', { month: 'short', timeZone: 'UTC' })

export default function Heatmap({ title, weeks }: { title: string; weeks: Week[] }) {
  const reduce = useReducedMotion()
  const scroller = useRef<HTMLDivElement>(null)
  const days = weeks.flat()
  const total = days.reduce((sum, d) => sum + d.count, 0)
  const active = days.filter((d) => d.count > 0).length

  useEffect(() => {
    if (scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth
  }, [])

  return (
    <section className="mt-16 rounded-2xl border border-hairline bg-surface p-6 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-2xl font-semibold">{title}</h2>
        <p className="font-mono text-xs text-brown">{total} in the last year · {active} active days</p>
      </div>

      <div className="mt-6 flex gap-2">
        <div aria-hidden="true" className="mt-6 grid grid-rows-7 gap-1 font-mono text-[10px] leading-3 text-muted">
          {['', 'Mon', '', 'Wed', '', 'Fri', ''].map((label, i) => <span key={i} className="h-3">{label}</span>)}
        </div>
        <div ref={scroller} role="img" aria-label={`${title}: ${total} in the last year`} className="flex gap-1 overflow-x-auto pb-2 pr-6">
          {weeks.map((week, i) => {
            const name = month(week)
            const starts = i === 0 ? weeks[2] && month(weeks[2]) === name : month(weeks[i - 1]) !== name
            return (
              <motion.div key={week[0].date} className="w-3 shrink-0"
                initial={reduce ? false : { opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.015 }}>
                <span className="block h-5 whitespace-nowrap font-mono text-[10px] text-muted">{starts ? name : ''}</span>
                <div className="mt-1 grid grid-rows-7 gap-1">
                  {week.map((day) => (
                    <span key={day.date} title={`${day.date}: ${day.count}`}
                      className="h-3 w-3 rounded-[3px] hover:ring-1 hover:ring-text"
                      style={{ background: shade(day.count), gridRow: new Date(day.date).getUTCDay() + 1 }} />
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      <div aria-hidden="true" className="mt-4 flex items-center justify-end gap-1 font-mono text-[10px] text-muted">
        Less
        {[0, 35, 65, 100].map((level) => <span key={level} className="h-3 w-3 rounded-[3px]" style={{ background: color(level) }} />)}
        More
      </div>
    </section>
  )
}