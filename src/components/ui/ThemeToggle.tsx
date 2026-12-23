import { useEffect, useState, type MouseEvent } from 'react'
import { flushSync } from 'react-dom'

export default function ThemeToggle() {
  const [theme, setTheme] = useState('dark')
  useEffect(() => { setTheme(document.documentElement.dataset.theme ?? 'dark') }, [])

  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const next = theme === 'dark' ? 'light' : 'dark'
    const root = document.documentElement
    const apply = () => {
      root.dataset.theme = next
      try { localStorage.setItem('theme', next) } catch {}
      flushSync(() => setTheme(next))
    }

    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply()
      return
    }

    // The new theme bursts out from the button and covers the farthest corner
    const box = e.currentTarget.getBoundingClientRect()
    const x = box.left + box.width / 2
    const y = box.top + box.height / 2
    root.style.setProperty('--vt-x', `${x}px`)
    root.style.setProperty('--vt-y', `${y}px`)
    root.style.setProperty('--vt-r', `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`)
    document.startViewTransition(apply)
  }

  const dark = theme === 'dark'
  return (
    <button onClick={toggle} aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}
      className="grid size-10 place-items-center text-brown hover:text-accent">
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
        className={`size-5 transition-transform duration-700 motion-reduce:transition-none ${dark ? '' : 'rotate-180'}`}>
        {dark
          ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5" /></>
          : <path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z" />}
      </svg>
    </button>
  )
}