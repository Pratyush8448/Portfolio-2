import { additionalProjects, currentProject } from '../../data/current'

const all = [...(currentProject ? [currentProject] : []), ...additionalProjects]

export default function CurrentlyBuilding() {
  if (all.length === 0) return null

  return (
    <aside className="mt-12 rounded-2xl border border-dashed border-accent bg-surface p-6 md:p-8">
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-brown">
        <span aria-hidden="true" className="relative flex size-2">
          <span className="absolute size-full animate-ping rounded-full bg-accent motion-reduce:hidden" />
          <span className="relative size-2 rounded-full bg-accent" />
        </span>
        Currently working on
      </p>
      <ul className="mt-6 grid gap-8 md:grid-cols-3">
        {all.map((project) => (
          <li key={project.name} className="border-t border-hairline pt-4">
            <h2 className="text-xl font-semibold">{project.name}</h2>
            <p className="mt-2 text-muted">{project.description}</p>
          </li>
        ))}
      </ul>
    </aside>
  )
}