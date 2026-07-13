import { useState } from 'react'

const links = [
  { label: 'Docs', href: '#docs' },
  { label: 'Templates', href: '#templates' },
  { label: 'Examples', href: '#examples' },
  { label: 'GitHub', href: 'https://github.com' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-night/80 backdrop-blur">
      <nav className="container-lg flex items-center justify-between py-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/90">
            {/* pages icon */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <rect x="4" y="3" width="12" height="16" rx="2" fill="#fff" opacity="0.9" />
              <rect x="8" y="6" width="12" height="16" rx="2" fill="#C4B5FD" />
            </svg>
          </span>
          <span className="text-2xl font-bold text-white">Page UI</span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="text-slate-200 hover:text-white transition">
              {l.label}
            </a>
          ))}
          <a href="#" className="text-emerald-400 hover:text-emerald-300 transition">
            Skip the setup
          </a>
          {/* search */}
          <button aria-label="Search" className="text-slate-300 hover:text-white">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>
          {/* theme toggle (visual only) */}
          <button aria-label="Toggle theme" className="text-slate-300 hover:text-white">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z" />
            </svg>
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-white/5 bg-night px-6 pb-4">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="block py-3 text-slate-200 hover:text-white">
              {l.label}
            </a>
          ))}
          <a href="#" className="block py-3 text-emerald-400">Skip the setup</a>
        </div>
      )}
    </header>
  )
}
