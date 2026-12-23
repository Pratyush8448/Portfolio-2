import { useState } from 'react'
import PageTitle from '../../components/ui/PageTitle'
import { profile } from '../../data/profile'

const rows = [
  { command: 'email', label: profile.email, href: `mailto:${profile.email}` },
  { command: 'github', label: 'Pratyush8448', href: profile.github },
  { command: 'linkedin', label: 'LinkedIn profile', href: profile.linkedin },
  { command: 'resume', label: 'View resume', href: profile.resume },
]

export default function Contact() {
  const [status, setStatus] = useState('Copy email')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('Copied')
    } catch {
      setStatus('Copy failed')
    }
    setTimeout(() => setStatus('Copy email'), 2000)
  }

  return (
    <>
      <PageTitle intro="Email, GitHub, LinkedIn and resume.">Let's talk</PageTitle>

      <div className="mt-16 max-w-2xl rounded-2xl border border-hairline bg-surface p-6 font-mono text-sm md:p-8">
        <p className="text-muted">$ contact --list</p>
        <ul className="mt-4 divide-y divide-hairline">
          {rows.map((row) => (
            <li key={row.command}>
              <a href={row.href} target="_blank" rel="noreferrer"
                className="flex flex-col gap-1 py-4 hover:text-accent md:flex-row md:gap-8">
                <span className="w-24 text-brown">{row.command}</span>
                <span className="break-all">{row.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <button onClick={copy} aria-live="polite"
          className="mt-6 rounded-full bg-accent px-6 py-3 font-sans font-semibold text-on-accent">
          {status}
        </button>
      </div>
    </>
  )
}