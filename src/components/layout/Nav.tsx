import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import ThemeToggle from '../ui/ThemeToggle'
import { profile } from '../../data/profile'

const links = ['about', 'projects', 'code', 'skills', 'contact']

export default function Nav() {
  const [open, setOpen] = useState(false)
  const items = links.map((l) => (
    <NavLink key={l} to={`/${l}`} onClick={() => setOpen(false)}
      className={({ isActive }) => `capitalize ${isActive ? 'text-accent' : 'text-muted hover:text-text'}`}>
      {l}
    </NavLink>
  ))

  return (
    <>
      <header className="sticky top-0 z-20 h-14 border-b border-hairline bg-bg/80 backdrop-blur">
        <nav className="mx-auto flex h-full max-w-[1120px] items-center justify-between px-6 lg:px-16">
          <Link to="/" onClick={() => setOpen(false)} className="font-semibold">{profile.name}</Link>
          <div className="flex items-center gap-6">
            <div className="hidden gap-6 md:flex">{items}</div>
            <ThemeToggle />
            <button className="md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </nav>
      </header>
      {open && (
        <div className="fixed inset-x-0 bottom-0 top-14 z-10 flex flex-col gap-6 bg-bg p-6 text-3xl md:hidden">
          {items}
        </div>
      )}
    </>
  )
}