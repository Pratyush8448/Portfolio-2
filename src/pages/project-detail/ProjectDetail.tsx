import { Link, useParams } from 'react-router'
import PageTitle from '../../components/ui/PageTitle'
import { projects } from '../../data/projects'
import { descriptions } from '../../data/descriptions'
export default function ProjectDetail() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return (
      <>
        <PageTitle>Project not found</PageTitle>
        <Link to="/projects" className="mt-8 inline-block text-accent">All projects</Link>
      </>
    )
  }

  const description = descriptions[project.slug]

  const sections = [
  ['Problem', project.problem],
  ['Result', project.result],
].filter(([, text]) => text)

  return (
    <article className="mx-auto max-w-2xl">
      <Link to="/projects" className="font-mono text-sm text-brown">← All projects</Link>
      <h1 className="mt-8 text-4xl font-semibold tracking-tight md:text-6xl">{project.title}</h1>
      <p className="mt-6 text-lg text-muted">{project.summary}</p>

      <div className="mt-8 flex flex-wrap gap-4">
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer" className="rounded-full bg-accent px-6 py-3 font-semibold text-on-accent">Live demo</a>
        )}
        <a href={project.code} target="_blank" rel="noreferrer" className="rounded-full border border-hairline px-6 py-3">View code</a>
      </div>

      {description && (
        <>
          <section className="mt-16">
            <h2 className="text-2xl font-semibold">Overview</h2>
            <p className="mt-4">{description.overview}</p>
          </section>
          <section className="mt-12">
            <h2 className="text-2xl font-semibold">Highlights</h2>
            <ul className="mt-4 divide-y divide-hairline border-y border-hairline">
              {description.highlights.map((point) => (
                <li key={point} className="flex gap-4 py-3">
                  <span aria-hidden="true" className="text-accent">→</span>{point}
                </li>
              ))}
            </ul>
          </section>
        </>
      )}

      {sections.map(([heading, text]) => (
        <section key={heading} className="mt-16">
          <h2 className="text-2xl font-semibold">{heading}</h2>
          <p className="mt-4">{text}</p>
        </section>
      ))}

      <ul className="mt-16 flex flex-wrap gap-2 border-t border-hairline pt-8">
        {project.tech.map((t) => (
          <li key={t} className="rounded-full border border-hairline px-4 py-1 font-mono text-xs text-muted">{t}</li>
        ))}
      </ul>
      {project.note && <p className="mt-8 text-sm text-muted">{project.note}</p>}
    </article>
  )
}