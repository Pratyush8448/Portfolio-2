import PageTitle from '../../components/ui/PageTitle'
import data from '../../data/stats.json'
import Heatmap, { type Week } from './Heatmap'

interface Stats {
  leetcode: { total: number; easy: number; medium: number; hard: number; weeks?: Week[]; updated: string } | null
  github: { commits?: number; total: number; weeks: Week[]; repos: { name: string; url: string }[]; updated: string } | null
}

const { leetcode, github } = data as unknown as Stats

export default function Code() {
  return (
    <>
      <PageTitle intro="Problems solved and commits pushed.">Code</PageTitle>

      <div className="mt-16 grid gap-8 md:grid-cols-2">
        <div>
          <p className="text-7xl font-semibold">{leetcode?.total ?? '—'}</p>
          <p className="mt-2 text-muted">LeetCode problems solved</p>
          {leetcode && <p className="mt-2 font-mono text-xs text-brown">easy {leetcode.easy} / medium {leetcode.medium} / hard {leetcode.hard} · {leetcode.updated}</p>}
        </div>
        <div>
          <p className="text-7xl font-semibold">{github?.commits ?? '—'}</p>
          <p className="mt-2 text-muted">Lifetime GitHub commits</p>
          {github && <p className="mt-2 font-mono text-xs text-brown">{github.total} contributions in the last year · {github.updated}</p>}
        </div>
      </div>

      {github && <Heatmap title="GitHub contributions" weeks={github.weeks} />}
      {leetcode?.weeks && <Heatmap title="LeetCode submissions" weeks={leetcode.weeks} />}

      {github && (
        <>
          <h2 className="mt-16 text-3xl font-semibold">Recent repositories</h2>
          <ul className="mt-8 divide-y divide-hairline border-y border-hairline">
            {github.repos.map((repo) => (
              <li key={repo.name}>
                <a href={repo.url} target="_blank" rel="noreferrer" className="block py-4 hover:text-accent">{repo.name}</a>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  )
}