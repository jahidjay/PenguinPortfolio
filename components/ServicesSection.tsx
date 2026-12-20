import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { profile, services } from '@/lib/portfolio-data'

export function ServicesSection() {
  return (
    <div className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-sky-200/10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest mb-4">
              <span className="text-[#7dd8f8]">[ 02 ]</span>
              <span className="h-px w-10 bg-sky-200/20" />
              <span className="text-slate-400">Services</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-100">
              What you can hire me for.
            </h2>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-400 hover:text-[#7dd8f8] transition-colors shrink-0"
          >
            <span>Get in touch</span>
            <ArrowRight size={13} />
          </a>
        </div>

        {/* Hairline 4-column bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-sky-200/10">
          {services.map((service) => {
            const isWarm = service.accent === 'amber'
            return (
              <div
                key={service.index}
                className="group relative border-r border-b border-sky-200/10 bg-card/30 hover:bg-card/80 p-6 sm:p-7 flex flex-col justify-between min-h-[250px] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`font-mono text-xs font-medium ${
                        isWarm ? 'text-[#fdba74]' : 'text-[#7dd8f8]'
                      }`}
                    >
                      {service.index}
                    </span>
                    <ArrowUpRight
                      size={16}
                      className={`transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isWarm
                          ? 'text-slate-600 group-hover:text-[#fdba74]'
                          : 'text-slate-600 group-hover:text-[#7dd8f8]'
                      }`}
                    />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-100 mb-3 leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 font-mono text-[10px] uppercase tracking-widest text-slate-500 group-hover:text-slate-300 transition-colors">
                  {service.tag}
                </div>
              </div>
            )
          })}

          {/* 8th cell: Complementary warm-orange + ice-blue CTA */}
          <a
            href={`mailto:${profile.email}`}
            className="group relative overflow-hidden border-r border-b border-sky-200/10 bg-card/60 p-6 sm:p-7 flex flex-col justify-between min-h-[250px] transition-colors hover:bg-card"
          >
            <div className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full bg-gradient-to-br from-orange-400/20 via-sky-400/15 to-transparent blur-2xl" />
            <div className="relative z-10">
              <div className="font-mono text-[11px] uppercase tracking-widest text-[#fdba74] mb-6">
                Something else?
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-100 leading-snug">
                Tell me what you need and I&apos;ll say honestly how I can help.
              </h3>
            </div>

            <div className="relative z-10 mt-8 inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-300 group-hover:text-[#7dd8f8] transition-colors break-all">
              <span>{profile.email}</span>
              <ArrowUpRight size={13} className="shrink-0" />
            </div>
          </a>
        </div>
      </div>
    </div>
  )
}
