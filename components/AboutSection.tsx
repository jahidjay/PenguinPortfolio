import { aboutProfile } from '@/lib/portfolio-data'

export function AboutSection() {
  return (
    <div className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-sky-200/10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest mb-4">
            <span className="text-[#7dd8f8]">[ 03 ]</span>
            <span className="h-px w-10 bg-sky-200/20" />
            <span className="text-slate-400">About</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-100 max-w-2xl leading-[1.08]">
            One engineer, systems to AI.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Frosted Engineer Profile Spec Card */}
          <aside className="lg:col-span-5 rounded-xl border border-sky-200/12 bg-card/80 p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2 pb-4 mb-2 border-b border-sky-200/10">
              <span className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                Engineer Profile
              </span>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#7dd8f8]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7dd8f8] opacity-70" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7dd8f8]" />
                </span>
                Online
              </span>
            </div>

            <dl className="divide-y divide-sky-200/10">
              {aboutProfile.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-slate-500 shrink-0">
                    {spec.label}
                  </dt>
                  <dd className="text-sm text-slate-100 sm:text-right font-medium">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>

          {/* Right: Editorial Narrative */}
          <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-slate-400 leading-relaxed">
            {aboutProfile.paragraphs.map((paragraph, idx) => (
              <p key={idx} className={idx === 0 ? 'text-slate-200' : ''}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
