import { Link } from 'react-router'
import GlowCard from '../../components/ui/GlowCard'
import Reveal from '../../components/ui/Reveal'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import { skillGroups } from '../../data/skills'
import data from '../../data/stats.json'
import ParticleName from './ParticleName'
import Portrait from './Portrait'

const { leetcode, github } = data as unknown as {
  leetcode: { total: number } | null
  github: { commits?: number } | null
}
const stats = [
  { value: projects.length, label: 'Projects', to: '/projects' },
  { value: leetcode?.total, label: 'LeetCode solved', to: '/code' },
  { value: github?.commits, label: 'GitHub commits', to: '/code' },
]
const ribbon = skillGroups.filter((g) => g.name === 'AI' || g.name === 'ML').flatMap((g) => g.skills)

export default function Home() {
  return (
    <>
      <section className="relative isolate -mt-24 grid min-h-[calc(100svh-3.5rem)] items-center gap-12 py-12 lg:-mt-40 lg:grid-cols-[1.1fr_1fr]">
        <div aria-hidden="true" className="dot-grid absolute inset-0 -z-20" />
        <div className="flex flex-col gap-8">
          <p className="w-fit rounded-full border border-hairline bg-surface px-4 py-1 font-mono text-xs text-brown">{profile.location}</p>
          <ParticleName />
          <p className="text-lg text-muted">{profile.roles.slice(1).join(' · ')}</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/projects" className="rounded-full bg-accent px-6 py-3 font-semibold text-on-accent transition hover:-translate-y-1">View projects</Link>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="rounded-full border border-hairline bg-bg px-6 py-3 transition hover:-translate-y-1 hover:border-brown">Resume</a>
          </div>
        </div>
        <Portrait />
      </section>

      <ul className="grid grid-cols-3 divide-x divide-hairline rounded-2xl border border-hairline bg-surface">
        {stats.map((s) => (
          <li key={s.label}>
            <Link to={s.to} className="block p-4 text-center hover:text-accent md:p-8">
              <p className="text-3xl font-semibold md:text-5xl">{s.value ?? '—'}</p>
              <p className="mt-2 font-mono text-xs text-brown">{s.label}</p>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-16 overflow-hidden border-y border-hairline py-6">
        <div className="marquee flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex gap-12 pr-12">
              {ribbon.map((skill) => <li key={skill} className="whitespace-nowrap font-mono text-muted">{skill}</li>)}
            </ul>
          ))}
        </div>
      </div>

      <section className="mt-24 lg:mt-40">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl font-semibold md:text-5xl">Featured work</h2>
          <Link to="/projects" className="text-accent">All projects →</Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {projects.filter((p) => p.featured).map((p, i) => (
            <div key={p.slug} className={i === 0 ? 'md:col-span-2' : ''}>
              <Reveal>
                <GlowCard>
                  <Link to={`/projects/${p.slug}`} className="group relative flex h-full flex-col p-8 md:p-12">
                    <p className="font-mono text-sm text-brown">0{i + 1}</p>
                    <h3 className={`mt-4 font-semibold ${i === 0 ? 'text-3xl md:text-5xl' : 'text-2xl'}`}>{p.title}</h3>
                    <p className="mt-4 max-w-xl text-muted">{p.summary}</p>
                    <div className="mt-auto flex items-end justify-between gap-4 pt-8">
                      <p className="font-mono text-xs text-brown">{p.tech.slice(0, 4).join(' / ')}</p>
                      <span aria-hidden="true" className="text-2xl text-accent transition group-hover:translate-x-2">→</span>
                    </div>
                  </Link>
                </GlowCard>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-24 rounded-2xl border border-hairline bg-surface px-6 py-16 text-center lg:mt-40">
        <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">Get in touch</h2>
        <p className="mt-4 text-muted">{profile.tagline}</p>
        <a href={`mailto:${profile.email}`} className="mt-8 inline-block max-w-full break-all rounded-full bg-accent px-6 py-3 font-semibold text-on-accent">{profile.email}</a>
      </section>
    </>
  )
}