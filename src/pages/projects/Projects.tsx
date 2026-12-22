import { useState } from 'react'
import { Link } from 'react-router'
import PageTitle from '../../components/ui/PageTitle'
import { projects } from '../../data/projects'
import EmbeddingMap from './EmbeddingMap'

export default function Projects() {
  const [view, setView] = useState<'map' | 'list'>('map')

  return (
    <>
      <PageTitle>Projects</PageTitle>
      <div className="mt-8 flex gap-4">
        {(['map', 'list'] as const).map((v) => (
          <button key={v} onClick={() => setView(v)} aria-pressed={view === v}
            className={`rounded-full border border-hairline px-6 py-2 capitalize ${view === v ? 'text-accent' : 'text-muted'}`}>
            {v}
          </button>
        ))}
      </div>

      {view === 'map' && (
        <div className="mt-8">
          <EmbeddingMap />
          <p className="mt-4 font-mono text-sm text-muted">Projects that share more tech sit closer together.</p>
        </div>
      )}

      <ul className={`mt-8 divide-y divide-hairline border-y border-hairline ${view === 'map' ? 'md:hidden' : ''}`}>
        {projects.map((p, i) => (
          <li key={p.slug}>
            <Link to={`/projects/${p.slug}`} className="block py-8 hover:text-accent">
              <h2 className="text-2xl font-semibold">
                <span className="mr-3 font-mono text-sm text-brown">{i + 1}</span>{p.title}
              </h2>
              <p className="mt-2 text-muted">{p.summary}</p>
              <p className="mt-4 font-mono text-xs uppercase text-brown">{p.category}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}