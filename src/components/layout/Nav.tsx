import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import ThemeToggle from '../ui/ThemeToggle'
import { profile } from '../../data/profile'

const links = ['about', 'projects', 'code', 'skills', 'contact']

export default function Nav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <header className="sticky top-0 z-20 h-14 px-3 pt-2">
        <nav className="mx-auto flex h-12 max-w-[1120px] items-center justify-between rounded-full border border-hairline bg-surface/80 px-4 backdrop-blur-md md:px-2 md:pl-6">
          <Link to="/" onClick={close} className="text-sm font-semibold md:text-base">{profile.name}</Link>

          <div className="flex items-center gap-4">
            <div className="hidden items-center md:flex">
              {links.map((l) => (
                <NavLink key={l} to={`/${l}`} className="relative rounded-full px-4 py-1.5 text-sm capitalize">
                  {({ isActive }) => (
                    <>
                      {isActive && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-accent" />}
                      <span className={`relative ${isActive ? 'font-semibold text-on-accent' : 'text-muted hover:text-text'}`}>{l}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </div>
            <div className="md:pr-3"><ThemeToggle /></div>
            <button className="flex h-8 w-8 flex-col items-center justify-center gap-1.5 md:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
              <motion.span className="h-0.5 w-5 bg-text" animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} />
              <motion.span className="h-0.5 w-5 bg-text" animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-x-0 bottom-0 top-14 z-10 flex flex-col justify-center gap-2 bg-bg px-8 md:hidden">
            {links.map((l, i) => (
              <motion.div key={l} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}>
                <NavLink to={`/${l}`} onClick={close}
                  className={({ isActive }) => `flex items-baseline gap-4 border-b border-hairline py-4 text-4xl font-semibold capitalize ${isActive ? 'text-accent' : ''}`}>
                  <span className="font-mono text-xs text-brown">0{i + 1}</span>
                  {l}
                </NavLink>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}