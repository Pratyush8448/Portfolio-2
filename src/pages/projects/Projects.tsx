import { useState } from 'react'
import { Link } from 'react-router'
import GlowCard from '../../components/ui/GlowCard'
import PageTitle from '../../components/ui/PageTitle'
import { projects } from '../../data/projects'
import CurrentlyBuilding from './CurrentlyBuilding'
import EmbeddingMap from './EmbeddingMap'

export default function Projects() {
  const [view, setView] = useState<'map' | 'list'>('map')

  return (
    <>
      <PageTitle intro="AI, machine learning, web and DevOps work.">Projects</PageTitle>
      <div className="mt-8 flex gap-4">
        {(['map', 'list'] as const).map((v) => (
          <button key={v} onClick={() => setView(v)} aria-pressed={view === v}
            className={`rounded-full border px-6 py-2 capitalize ${view === v ? 'border-accent text-accent' : 'border-hairline text-muted'}`}>
            {v}
          </button>
        ))}
      </div>

      {view === 'map' && (
        <div className="mt-8">
          <EmbeddingMap />
          <p className="mt-4 font-mono text-sm text-muted">Projects that share similar tech sit closer together.</p>
        </div>
      )}

      <ul className={`mt-8 grid gap-4 md:grid-cols-2 ${view === 'map' ? 'md:hidden' : ''}`}>
        {projects.map((p, i) => (
          <li key={p.slug}>
            <GlowCard>
              <Link to={`/projects/${p.slug}`} className="relative block h-full p-6 md:p-8">
                <p className="font-mono text-xs uppercase text-brown">{i + 1} · {p.category}</p>
                <h2 className="mt-4 text-2xl font-semibold">{p.title}</h2>
                <p className="mt-2 text-muted">{p.summary}</p>
              </Link>
            </GlowCard>
          </li>
        ))}
      </ul>

      <CurrentlyBuilding />
    </>
  )
}