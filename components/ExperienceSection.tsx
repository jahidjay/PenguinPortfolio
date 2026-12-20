import { experiences } from '@/lib/portfolio-data'

export function ExperienceSection() {
  return (
    <div className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-sky-200/10">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-14">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest mb-4">
            <span className="text-[#7dd8f8]">[ 04 ]</span>
            <span className="h-px w-10 bg-sky-200/20" />
            <span className="text-slate-400">Experience</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-100">
            Where I&apos;ve worked.
          </h2>
        </div>

        {/* Clean 2-column editorial timeline with diamond markers */}
        <div className="space-y-10 sm:space-y-12">
          {experiences.map((exp) => (
            <div
              key={`${exp.company}-${exp.period}`}
              className="group grid grid-cols-1 md:grid-cols-[11rem_1.5rem_1fr] gap-3 md:gap-6 items-start"
            >
              {/* Left date column */}
              <div className="md:text-right md:pt-1.5 font-mono text-xs uppercase tracking-wider">
                <span
                  className={
                    exp.current ? 'text-[#7dd8f8]' : 'text-slate-500'
                  }
                >
                  {exp.period}
                </span>
              </div>

              {/* Vertical hairline rail + diamond marker */}
              <div className="hidden md:flex flex-col items-center relative self-stretch">
                <span
                  className={`mt-2 w-2.5 h-2.5 rotate-45 shrink-0 transition-colors ${
                    exp.current
                      ? 'bg-[#7dd8f8] shadow-[0_0_12px_rgba(125,216,248,0.65)]'
                      : 'border border-sky-300/45 bg-background group-hover:border-[#fdba74]'
                  }`}
                />
                <span className="w-px flex-1 bg-sky-200/12 mt-3 -mb-12 group-last:hidden" />
              </div>

              {/* Right editorial entry */}
              <div className="pb-2">
                <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-100">
                    {exp.company}
                  </h3>
                  {exp.current && (
                    <span className="px-2 py-0.5 rounded-full border border-orange-300/35 bg-orange-400/10 font-mono text-[10px] uppercase tracking-wider text-[#fdba74]">
                      Current
                    </span>
                  )}
                </div>

                <p className="font-mono text-[11px] uppercase tracking-widest mb-4">
                  <span className="text-slate-400">
                    {exp.role} · {exp.location} ·{' '}
                  </span>
                  <span
                    className={
                      exp.type === 'Full-Time'
                        ? 'text-[#fdba74]'
                        : 'text-sky-300/80'
                    }
                  >
                    {exp.type}
                  </span>
                </p>

                <ul className="space-y-2 max-w-2xl">
                  {exp.achievements.map((achievement) => (
                    <li
                      key={achievement}
                      className="text-sm sm:text-base text-slate-400 leading-relaxed flex gap-2.5"
                    >
                      <span
                        className={`shrink-0 ${
                          exp.current ? 'text-[#7dd8f8]' : 'text-slate-600'
                        }`}
                      >
                        —
                      </span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
