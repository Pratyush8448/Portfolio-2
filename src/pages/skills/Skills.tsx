import { useState } from 'react'
import { Link } from 'react-router'
import PageTitle from '../../components/ui/PageTitle'
import { projects } from '../../data/projects'
import { skillGroups } from '../../data/skills'

const key = (s: string) => s.toLowerCase().replace(/\s/g, '')
const projectsUsing = (skill: string) =>
  projects.filter((p) => p.tech.some((t) => key(t) === key(skill)))

export default function Skills() {
  const [selected, setSelected] = useState<string | null>(null)
  const related = selected ? projectsUsing(selected) : []

  return (
    <>
      <PageTitle>Skills</PageTitle>

      <div aria-live="polite" className="sticky top-14 z-[5] mt-8 min-h-28 border-b border-hairline bg-bg py-4">
        <p className="font-mono text-sm text-brown">
          {selected ? `Projects using ${selected}` : 'Hover or tap a skill'}
        </p>
        <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
          {related.map((p) => (
            <Link key={p.slug} to={`/projects/${p.slug}`} className="hover:text-accent">{p.title}</Link>
          ))}
          {selected && related.length === 0 && <span className="text-muted">None listed yet</span>}
        </div>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-5">
        {skillGroups.map((group) => (
          <section key={group.name}>
            <h2 className="text-xl font-semibold">{group.name}</h2>
            <ul className="mt-4 flex flex-wrap gap-2 md:flex-col md:items-start">
              {group.skills.map((skill) => (
                <li key={skill}>
                  <button
                    onMouseEnter={() => setSelected(skill)}
                    onFocus={() => setSelected(skill)}
                    onClick={() => setSelected(skill)}
                    aria-pressed={selected === skill}
                    className={`rounded-full border px-4 py-1 text-left text-sm ${selected === skill ? 'border-accent text-accent' : 'border-hairline text-muted'}`}
                  >
                    {skill}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}