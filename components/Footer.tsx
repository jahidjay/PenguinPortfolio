'use client'

import { ArrowUp } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'

const footerLinks = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Loadout' },
  { href: '#contact', label: 'Contact' },
]

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-sky-200/10 py-8 px-4 sm:px-6 lg:px-8 bg-[#070b10]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-slate-500">
          © {new Date().getFullYear()} {profile.name} ({profile.handle})
        </p>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-mono uppercase tracking-wider text-slate-400"
        >
          {footerLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#7dd8f8] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-slate-400 hover:text-[#fdba74] transition-colors cursor-pointer group"
        >
          <span>Back to top</span>
          <ArrowUp
            size={14}
            className="group-hover:-translate-y-0.5 transition-transform"
          />
        </button>
      </div>
    </footer>
  )
}
