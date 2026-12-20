'use client'

import { ArrowUpRight, Mail } from 'lucide-react'
import { impactStats, profile } from '@/lib/portfolio-data'

export function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="relative pt-32 sm:pt-40 overflow-hidden">
      {/* Upper subtle glacial-ice & warm-orange counter-glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[48rem] h-[24rem] bg-sky-400/10 rounded-full blur-[110px]" />
        <div className="absolute top-12 right-[8%] w-[26rem] h-[20rem] bg-orange-400/[0.065] rounded-full blur-[110px]" />
      </div>

      {/* Perspective horizon wireframe floor */}
      <div className="pointer-events-none hero-perspective-grid absolute inset-x-0 bottom-0 h-[55%] opacity-80" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top eyebrow row */}
        <div className="flex flex-wrap items-center gap-3 mb-7">
          <span className="inline-flex items-center px-2.5 py-1 rounded border border-sky-300/30 bg-sky-400/10 font-mono text-[11px] font-medium uppercase tracking-widest text-[#7dd8f8]">
            {profile.role}
          </span>
          <span className="h-1 w-1 rounded-full bg-[#fb923c]" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
            {profile.handle} · Neo Dimension
          </span>
        </div>

        {/* Display Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-[5.25rem] font-extrabold tracking-tight leading-[1.03] mb-10 sm:mb-14">
          <span className="block text-slate-100">Real-time C++ systems</span>
          <span className="block text-[#7dd8f8] ice-glow-text">
            &amp; local AI engineering.
          </span>
        </h1>

        {/* Split Bio + Dual Pill CTAs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-16 sm:pb-20">
          <p className="max-w-xl text-base sm:text-lg text-slate-400 leading-relaxed">
            {profile.summary}
          </p>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollTo('work')}
              className="inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#67d4f5] hover:bg-[#8be0fa] text-[#05131c] text-sm font-semibold transition-colors ice-pill-glow cursor-pointer"
            >
              <span>View projects</span>
              <span className="w-8 h-8 rounded-full bg-[#05131c] text-[#7dd8f8] flex items-center justify-center">
                <ArrowUpRight size={15} />
              </span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-3 pl-3 pr-5 py-2.5 rounded-full border border-sky-200/20 bg-card/70 hover:border-orange-300/40 hover:bg-orange-400/[0.06] text-slate-100 text-sm font-medium transition-colors cursor-pointer"
            >
              <span className="w-8 h-8 rounded-full border border-orange-300/35 bg-orange-400/10 text-[#fdba74] flex items-center justify-center">
                <Mail size={14} />
              </span>
              <span>Get in touch</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom 4-column numbered metric bar */}
      <div className="relative z-10 border-y border-sky-200/10 bg-[#070b10]/75 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-sky-200/10">
          {impactStats.map((stat) => (
            <div key={stat.index} className="px-4 sm:px-6 py-6">
              <div className="flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-400 mb-2">
                <span
                  className={
                    stat.accent === 'amber' ? 'text-[#fdba74]' : 'text-[#7dd8f8]'
                  }
                >
                  {stat.index}
                </span>
                <span>{stat.label}</span>
              </div>
              <div className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-slate-100">
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
