'use client'

import { useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { profile } from '@/lib/portfolio-data'

const socialLinks = [
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'Telegram', href: profile.telegram },
  { label: 'YouTube', href: profile.youtube },
]

export function ContactSection() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback: leave email mailto pill directly clickable
    }
  }

  return (
    <div className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-sky-200/10 bg-ice-grid overflow-hidden">
      {/* Subtle soothing ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[38rem] h-[22rem] bg-sky-400/[0.085] rounded-full blur-[110px]" />
        <div className="absolute bottom-0 right-[18%] w-[18rem] h-[12rem] bg-orange-400/[0.06] rounded-full blur-[90px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Eyebrow */}
        <div className="font-mono text-xs uppercase tracking-[0.2em] mb-6">
          <span className="text-[#7dd8f8]">[ 06 ]</span>{' '}
          <span className="text-slate-400">Press Start</span>
        </div>

        {/* Display Headline */}
        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6">
          <span className="block text-slate-100">Let&apos;s build</span>
          <span className="block text-[#7dd8f8] ice-glow-text">
            your next system.
          </span>
        </h2>

        <p className="text-base sm:text-lg text-slate-400 max-w-xl mx-auto mb-10 leading-relaxed">
          New Unreal Engine project, VR/PC performance pass, or local AI tooling? My inbox is open.
        </p>

        {/* Primary Email Pill + Copy Button */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#67d4f5] hover:bg-[#8be0fa] text-[#05131c] text-sm sm:text-base font-semibold transition-colors ice-pill-glow"
          >
            <span>{profile.email}</span>
            <span className="w-8 h-8 rounded-full bg-[#05131c] text-[#7dd8f8] flex items-center justify-center">
              <ArrowUpRight size={16} />
            </span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-full border font-mono text-xs uppercase tracking-widest transition-colors cursor-pointer ${
              copied
                ? 'border-orange-300/50 bg-orange-400/15 text-[#fdba74]'
                : 'border-sky-200/20 bg-card/70 text-slate-300 hover:border-sky-300/40 hover:text-white'
            }`}
          >
            {copied ? (
              <>
                <Check size={14} />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy size={14} />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>

        {/* Social Links */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-sky-200/12 bg-[#070b10]/70 hover:border-sky-300/35 hover:text-[#7dd8f8] text-xs sm:text-sm font-medium text-slate-300 transition-colors"
            >
              <span>{link.label}</span>
              <ArrowUpRight size={13} />
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
