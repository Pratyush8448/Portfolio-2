import { Link } from 'react-router'
import Reveal from '../../components/ui/Reveal'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import ParticleName from './ParticleName'

export default function Home() {
  return (
    <>
      <section className="-mt-24 flex min-h-[calc(100svh-3.5rem)] flex-col justify-center gap-8 lg:-mt-40">
        <ParticleName />
        <p className="text-muted">{profile.roles.slice(1).join(' · ')}</p>
        <div className="flex flex-wrap gap-4">
          <Link to="/projects" className="rounded-full bg-accent px-6 py-3 font-semibold text-on-accent">View projects</Link>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="rounded-full border border-hairline px-6 py-3">Resume</a>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-semibold md:text-5xl">Featured work</h2>
        {projects.filter((p) => p.featured).map((p) => (
          <Reveal key={p.slug}>
            <Link to={`/projects/${p.slug}`} className="block rounded-2xl border border-hairline bg-surface p-8 hover:border-brown md:p-16">
              <h3 className="text-2xl font-semibold md:text-4xl">{p.title}</h3>
              <p className="mt-4 max-w-xl text-muted">{p.summary}</p>
              <p className="mt-8 font-mono text-sm text-brown">{p.tech.slice(0, 4).join(' / ')}</p>
            </Link>
          </Reveal>
        ))}
      </section>

      <section className="mt-24 border-t border-hairline pt-16 lg:mt-40">
        <h2 className="text-3xl font-semibold md:text-5xl">Get in touch</h2>
        <div className="mt-8 flex flex-wrap gap-6">
          <a href={`mailto:${profile.email}`} className="text-accent">{profile.email}</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </section>
    </>
  )
}