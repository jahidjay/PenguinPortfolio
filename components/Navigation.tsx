'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'

const navItems = [
  { id: 'work', num: '01', label: 'Work' },
  { id: 'services', num: '02', label: 'Services' },
  { id: 'about', num: '03', label: 'About' },
  { id: 'experience', num: '04', label: 'Experience' },
  { id: 'contact', num: '05', label: 'Contact' },
]

export function Navigation() {
  const [activeSection, setActiveSection] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        threshold: [0.2, 0.4, 0.6],
        rootMargin: '-18% 0px -45% 0px',
      }
    )

    navItems.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const handleNavClick = (id: string) => {
    setMobileOpen(false)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 pointer-events-none">
      <div className="max-w-4xl mx-auto pointer-events-auto relative">
        <div className="h-14 rounded-full border border-sky-200/15 bg-[#080d14]/85 backdrop-blur-xl px-3 sm:px-4 flex items-center justify-between gap-3 shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
          {/* Brand monogram */}
          <button
            type="button"
            onClick={() => handleNavClick('hero')}
            className="flex items-center gap-2.5 group shrink-0 cursor-pointer"
          >
            <span className="w-8 h-8 rounded-md border border-sky-300/35 bg-sky-400/10 flex items-center justify-center font-mono text-xs font-semibold text-[#7dd8f8] group-hover:border-orange-300/50 transition-colors">
              {profile.initials}
            </span>
            <span className="text-sm font-semibold text-slate-100 tracking-tight">
              {profile.name}
            </span>
          </button>

          {/* Desktop nav links */}
          <nav
            className="hidden md:flex items-center gap-1 lg:gap-2"
            aria-label="Primary navigation"
          >
            {navItems.map(({ id, num, label }) => {
              const isActive = activeSection === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNavClick(id)}
                  className={`px-2.5 py-1.5 rounded-full text-xs lg:text-sm font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'text-white bg-sky-300/10'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? 'text-[#fdba74]' : 'text-sky-400/75'
                    }`}
                  >
                    {num}
                  </span>
                  <span>{label}</span>
                </button>
              )
            })}
          </nav>

          {/* Status CTA pill + Mobile menu button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#67d4f5] hover:bg-[#8be0fa] text-[#05131c] text-xs font-semibold transition-colors ice-pill-glow cursor-pointer"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#05131c]" />
              <span>{profile.statusText}</span>
            </button>

            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-sky-200/15 text-slate-200 hover:bg-sky-300/10 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {/* Mobile frosted dropdown */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden mt-2 rounded-2xl border border-sky-200/15 bg-[#080d14]/95 backdrop-blur-xl p-3 space-y-1 shadow-[0_16px_48px_rgba(0,0,0,0.6)]"
          >
            {navItems.map(({ id, num, label }) => {
              const isActive = activeSection === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNavClick(id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white bg-sky-300/10'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="font-mono text-xs text-sky-400/80">{num}</span>
                  <span>{label}</span>
                </button>
              )
            })}
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#67d4f5] hover:bg-[#8be0fa] text-[#05131c] text-sm font-semibold transition-colors cursor-pointer"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#05131c]" />
              <span>{profile.statusText}</span>
            </button>
          </nav>
        )}
      </div>
    </header>
  )
}
