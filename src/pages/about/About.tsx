import PageTitle from '../../components/ui/PageTitle'
import Reveal from '../../components/ui/Reveal'
import { certificates, education, experience, profile } from '../../data/profile'
import ScrollText from './ScrollText'
import Timeline from './Timeline'

const year = (period: string) => Number(period.match(/\d{4}/)?.[0])
const timeline = [...education, ...experience].sort((a, b) => year(a.period) - year(b.period))
const heading = 'font-mono text-xs uppercase tracking-[0.2em] text-brown'

export default function About() {
  return (
    <>
      <PageTitle intro="Education, internships and certificates.">{`${profile.tagline}.`}</PageTitle>

      <section className="mt-24 lg:mt-32">
        <ScrollText text={profile.about} />
        <dl className="mt-12 flex flex-wrap gap-x-16 gap-y-6 border-t border-hairline pt-6">
          <div><dt className={heading}>Based in</dt><dd className="mt-2">{profile.location}</dd></div>
          <div><dt className={heading}>Focus</dt><dd className="mt-2">{profile.roles.slice(1).join(' · ')}</dd></div>
        </dl>
      </section>

      <section className="mt-32 lg:mt-48">
        <h2 className={heading}>The journey</h2>
        <Timeline items={timeline} />
      </section>

      <section className="mt-32 lg:mt-48">
        <h2 className={heading}>Certificates</h2>
        <ul className="mt-8 border-t border-hairline">
          {certificates.map((c) => (
            <li key={c.title} className="border-b border-hairline">
              <Reveal>
                <div className="group relative flex flex-col gap-2 py-6 md:flex-row md:items-baseline md:justify-between md:gap-8">
                  <h3 className="text-xl font-semibold transition duration-500 group-hover:translate-x-3 group-hover:text-accent motion-reduce:transform-none md:text-2xl">{c.title}</h3>
                  <p className="font-mono text-xs text-muted md:shrink-0">{c.issuer} · {c.period}</p>
                  <span aria-hidden="true" className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}