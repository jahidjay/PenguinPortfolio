import { marqueeSkills, skillCategories } from '@/lib/portfolio-data'

export function SkillsMatrix() {
  const repeatedSkills = [...marqueeSkills, ...marqueeSkills]

  return (
    <div className="py-20 sm:py-28 border-t border-sky-200/10">
      {/* Header */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest mb-4">
          <span className="text-[#7dd8f8]">[ 05 ]</span>
          <span className="h-px w-10 bg-sky-200/20" />
          <span className="text-slate-400">Loadout</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-100">
          Skills I bring to the team.
        </h2>
      </div>

      {/* Seamless Marquee Strip */}
      <div className="border-y border-sky-200/10 bg-card/40 py-4 overflow-hidden mb-14">
        <div className="animate-marquee items-center">
          {repeatedSkills.map((skill, idx) => (
            <span
              key={`${skill}-${idx}`}
              className="inline-flex items-center whitespace-nowrap"
            >
              <span className="text-base sm:text-lg font-medium text-slate-300 px-6">
                {skill}
              </span>
              <span
                aria-hidden="true"
                className={
                  idx % 2 === 0 ? 'text-[#7dd8f8] text-sm' : 'text-[#fb923c] text-sm'
                }
              >
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Hairline-divided 3x2 Loadout Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-sky-200/10">
          {skillCategories.map((category) => {
            const isWarm = category.accent === 'amber'
            return (
              <div
                key={category.index}
                className="border-r border-b border-sky-200/10 bg-card/25 hover:bg-card/65 p-7 sm:p-8 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div
                    className={`font-mono text-xs font-medium mb-6 ${
                      isWarm ? 'text-[#fdba74]' : 'text-[#7dd8f8]'
                    }`}
                  >
                    {category.index}
                  </div>
                  <h3 className="text-xl font-bold text-slate-100 mb-3">
                    {category.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-8">
                    {category.summary}
                  </p>
                </div>

                {/* Slash-formatted uppercase mono tags */}
                <div className="flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  {category.skills.map((skill) => (
                    <span key={skill}>/{skill}</span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
