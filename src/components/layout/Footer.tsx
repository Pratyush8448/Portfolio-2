import { Link } from 'react-router'
import { profile } from '../../data/profile'

const pages = ['about', 'projects', 'code', 'skills', 'contact']
const social = [
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'Resume', href: profile.resume },
]

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-surface">
      <div className="mx-auto max-w-[1120px] px-6 py-16 lg:px-16">
        <div className="grid gap-8 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <p className="text-2xl font-semibold">{profile.name}</p>
            <p className="mt-2 text-muted">{profile.tagline}</p>
            <a href={`mailto:${profile.email}`} className="mt-4 inline-block break-all text-accent">{profile.email}</a>
          </div>
          <nav aria-label="Footer" className="flex flex-col items-start gap-2">
            {pages.map((p) => (
              <Link key={p} to={`/${p}`} className="capitalize text-muted hover:text-text">{p}</Link>
            ))}
          </nav>
          <div className="flex flex-col items-start gap-2">
            {social.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="text-muted hover:text-text">{s.label} ↗</a>
            ))}
          </div>
        </div>
        <div className="mt-16 flex justify-between border-t border-hairline pt-6 font-mono text-xs text-brown">
          <span>© {new Date().getFullYear()} {profile.location}</span>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top ↑</button>
        </div>
      </div>
    </footer>
  )
}