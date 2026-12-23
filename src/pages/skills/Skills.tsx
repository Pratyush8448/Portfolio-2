import { useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import PageTitle from '../../components/ui/PageTitle'
import Reveal from '../../components/ui/Reveal'
import { projects } from '../../data/projects'
import { skillGroups } from '../../data/skills'

const key = (s: string) => s.toLowerCase().replace(/\s/g, '')
const projectsUsing = (skill: string) =>
  projects.filter((p) => p.tech.some((t) => key(t) === key(skill)))

export default function Skills() {
  const [selected, setSelected] = useState('Python')
  const [hovering, setHovering] = useState(false)
  const related = projectsUsing(selected)

  return (
    <>
      <PageTitle intro="Tools I work with, linked to the projects that use them.">Skills</PageTitle>

      <div className="mt-16 grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div onMouseLeave={() => setHovering(false)}>
          {skillGroups.map((group, i) => (
            <Reveal key={group.name}>
              <section className="border-t border-hairline py-8">
                <h2 className="flex items-baseline gap-3 text-2xl font-semibold">
                  <span className="font-mono text-xs text-brown">0{i + 1}</span>{group.name}
                </h2>
                <ul className="mt-6 flex flex-wrap gap-3">
                  {group.skills.map((skill) => {
                    const active = selected === skill
                    const choose = () => { setSelected(skill); setHovering(true) }
                    return (
                      <li key={skill}>
                        <button onMouseEnter={choose} onFocus={choose} onClick={choose} aria-pressed={active}
                          className={`flex items-center gap-2 rounded-2xl border px-4 py-3 transition duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 ${active ? 'border-accent bg-accent text-on-accent' : 'border-hairline bg-surface'} ${hovering && !active ? 'opacity-40' : ''}`}>
                          {skill}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>

        <aside aria-live="polite" className="sticky bottom-3 max-h-[40svh] self-end overflow-y-auto rounded-2xl border border-hairline bg-surface p-6 lg:top-20 lg:max-h-[75svh] lg:self-start">
          <AnimatePresence mode="wait">
            <motion.div key={selected} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <p className="text-3xl font-semibold text-accent">{selected}</p>
              <p className="mt-1 font-mono text-xs text-brown">
                {related.length} {related.length === 1 ? 'project' : 'projects'}
              </p>
              <ul className="mt-4 divide-y divide-hairline">
                {related.map((p) => (
                  <li key={p.slug}>
                    <Link to={`/projects/${p.slug}`} className="block py-3 hover:text-accent">{p.title} →</Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </aside>
      </div>
    </>
  )
}