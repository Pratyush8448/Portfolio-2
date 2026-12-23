import GlowCard from '../../components/ui/GlowCard'
import PageTitle from '../../components/ui/PageTitle'
import Reveal from '../../components/ui/Reveal'
import { certificates, education, experience, profile } from '../../data/profile'
import TrainingCurve from './TrainingCurve'

const year = (period: string) => Number(period.match(/\d{4}/)?.[0])
const timeline = [...education, ...experience].sort((a, b) => year(a.period) - year(b.period))

export default function About() {
  return (
    <>
      <PageTitle intro="Education, internships and certificates.">{`${profile.tagline}.`}</PageTitle>

      <div className="mt-16 grid gap-8 md:grid-cols-2">
        <p>{profile.about}</p>
        <dl className="space-y-4 border-t border-hairline pt-8 md:border-l md:border-t-0 md:pl-8 md:pt-0">
          <div><dt className="font-mono text-xs text-brown">Based in</dt><dd>{profile.location}</dd></div>
          <div><dt className="font-mono text-xs text-brown">Focus</dt><dd>{profile.roles.slice(1).join(', ')}</dd></div>
        </dl>
      </div>

      <section className="mt-24 lg:mt-40">
        <h2 className="text-3xl font-semibold md:text-5xl">Training so far</h2>
        <div className="mt-8"><TrainingCurve count={timeline.length} /></div>
        <ol className="mt-8 divide-y divide-hairline border-y border-hairline">
          {timeline.map((item, i) => (
            <li key={item.title + item.period} className="flex gap-6 py-6">
              <span className="font-mono text-accent">{i + 1}</span>
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-muted">{item.place} · {item.period}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-24 lg:mt-40">
        <h2 className="text-3xl font-semibold md:text-5xl">Certificates</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {certificates.map((c) => (
            <Reveal key={c.title}>
              <GlowCard className="p-6">
                <h3 className="relative font-semibold">{c.title}</h3>
                <p className="relative mt-2 text-muted">{c.issuer} · {c.period}</p>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}