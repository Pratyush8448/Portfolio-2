import { useState } from 'react'
import PageTitle from '../../components/ui/PageTitle'
import Reveal from '../../components/ui/Reveal'
import { profile } from '../../data/profile'
import WaveEmail from './WaveEmail'

const links = [
  { label: 'GitHub', detail: 'Pratyush8448', href: profile.github },
  { label: 'LinkedIn', detail: 'Connect with me', href: profile.linkedin },
  { label: 'Resume', detail: 'View online', href: profile.resume },
]

export default function Contact() {
  const [status, setStatus] = useState('Click the email to copy')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('Copied to clipboard ✓')
    } catch {
      setStatus('Copy failed, use the mail link')
    }
    setTimeout(() => setStatus('Click the email to copy'), 2000)
  }

  return (
    <>
      <PageTitle intro="Have an idea, a role or a question? Write to me.">Let's talk</PageTitle>

      <section className="mt-24 lg:mt-32">
        <WaveEmail email={profile.email} onClick={copy} />
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
          <p aria-live="polite" className="font-mono text-xs text-brown">{status}</p>
          <a href={`mailto:${profile.email}`} className="rounded-full bg-accent px-6 py-3 font-semibold text-on-accent transition duration-300 hover:-translate-y-1 motion-reduce:transform-none">
            Open mail app
          </a>
        </div>
      </section>

      <ul className="mt-24 border-t border-hairline lg:mt-32">
        {links.map((link) => (
          <li key={link.label} className="border-b border-hairline">
            <Reveal>
              <a href={link.href} target="_blank" rel="noreferrer"
                className="group relative flex items-center justify-between gap-4 overflow-hidden px-2 py-8 md:px-6">
                <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-500 group-hover:scale-y-100 group-focus-visible:scale-y-100 motion-reduce:transition-none" />
                <span className="relative text-3xl font-semibold tracking-tight group-hover:text-on-accent group-focus-visible:text-on-accent md:text-5xl">{link.label}</span>
                <span className="relative flex items-center gap-4 font-mono text-xs text-muted group-hover:text-on-accent group-focus-visible:text-on-accent">
                  {link.detail}
                  <span className="text-2xl transition-transform duration-500 group-hover:rotate-45 motion-reduce:transform-none">↗</span>
                </span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </>
  )
}