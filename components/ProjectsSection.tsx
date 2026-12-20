'use client'

import { useState } from 'react'
import {
  ArrowUpRight,
  ChevronDown,
  Code,
  ExternalLink,
  Play,
} from 'lucide-react'
import {
  PROJECT_CATEGORIES,
  profile,
  projects,
  type ProjectCategory,
} from '@/lib/portfolio-data'

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.categories.includes(activeCategory))

  const featuredProjects = filteredProjects.filter((project) => project.featured)

  const getCount = (category: 'All' | ProjectCategory) =>
    category === 'All'
      ? projects.length
      : projects.filter((project) => project.categories.includes(category)).length

  const toggleRow = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  return (
    <div className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest mb-4">
              <span className="text-[#7dd8f8]">[ 01 ]</span>
              <span className="h-px w-10 bg-sky-200/20" />
              <span className="text-slate-400">Featured Work</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-100">
              Systems, games &amp; AI tooling.
            </h2>
          </div>

          {/* Interactive category filter tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category
              const isAI = category === 'AI Engineering'
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                    isActive
                      ? isAI
                        ? 'bg-orange-400/15 text-[#fdba74] border-orange-300/40'
                        : 'bg-sky-400/15 text-[#7dd8f8] border-sky-300/40'
                      : 'bg-card/50 text-slate-400 border-sky-200/10 hover:text-slate-100 hover:border-sky-200/25'
                  }`}
                >
                  {isAI && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#fb923c]" />
                  )}
                  <span>{category}</span>
                  <span className="font-mono text-[11px] opacity-75">
                    {getCount(category)}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Featured Split Showcase Cards */}
        {featuredProjects.length > 0 && (
          <div className="space-y-6 mb-14">
            {featuredProjects.map((project, idx) => {
              const isWarm = project.statusTone === 'amber'
              return (
                <article
                  key={project.id}
                  className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-sky-200/12 bg-card/80 overflow-hidden hover:border-sky-300/30 transition-colors"
                >
                  {/* Left Architectural HUD Preview Pane */}
                  <div className="relative lg:col-span-5 bg-[#090f17] bg-ice-grid border-b lg:border-b-0 lg:border-r border-sky-200/10 p-6 sm:p-8 flex flex-col justify-between min-h-[220px] overflow-hidden">
                    <div
                      className={`pointer-events-none absolute -top-12 -left-12 w-56 h-56 rounded-full blur-[70px] ${
                        isWarm ? 'bg-orange-400/15' : 'bg-sky-400/15'
                      }`}
                    />
                    <div
                      className={`pointer-events-none absolute -bottom-16 -right-12 w-48 h-48 rounded-full blur-[70px] ${
                        isWarm ? 'bg-sky-400/10' : 'bg-orange-400/10'
                      }`}
                    />

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded border border-sky-200/15 bg-[#070b10]/80 font-mono text-[10px] uppercase tracking-wider text-slate-300">
                        {project.platform}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider ${
                          isWarm ? 'text-[#fdba74]' : 'text-[#7dd8f8]'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isWarm ? 'bg-[#fb923c]' : 'bg-[#7dd8f8]'
                          }`}
                        />
                        {project.status}
                      </span>
                    </div>

                    {/* Monospace telemetry lines */}
                    {project.telemetry && (
                      <div className="relative z-10 mt-10 space-y-2.5 font-mono text-xs text-slate-300">
                        {project.telemetry.map((line) => (
                          <div
                            key={line}
                            className="flex items-start gap-2 rounded-md border border-sky-200/10 bg-[#070b10]/70 px-3 py-2"
                          >
                            <span
                              className={
                                isWarm ? 'text-[#fdba74]' : 'text-[#7dd8f8]'
                              }
                            >
                              &gt;
                            </span>
                            <span className="break-words">{line}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right Details Pane */}
                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs uppercase tracking-wider mb-3">
                        <span>
                          <span
                            className={
                              isWarm ? 'text-[#fdba74]' : 'text-[#7dd8f8]'
                            }
                          >
                            0{idx + 1} / 0{featuredProjects.length}
                          </span>
                          <span className="text-slate-500">
                            {' '}
                            — {project.categories[0]}
                          </span>
                        </span>
                        {project.period && (
                          <span className="text-slate-500">{project.period}</span>
                        )}
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-100 mb-3">
                        {project.title}
                      </h3>
                      <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-5">
                        {project.description}
                      </p>

                      {/* Achievements */}
                      <ul className="space-y-2 text-sm text-slate-300 mb-6">
                        {project.achievements.map((item) => (
                          <li key={item} className="flex gap-2.5">
                            <span
                              className={`shrink-0 ${
                                isWarm ? 'text-[#fb923c]' : 'text-[#7dd8f8]'
                              }`}
                            >
                              →
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      {/* Tech chips */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded border border-sky-200/12 bg-white/[0.025] font-mono text-[11px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Optional links — rendered only when present */}
                      {project.links &&
                        (project.links.github ||
                          project.links.demo ||
                          project.links.video) && (
                          <div className="flex flex-wrap gap-4 mt-5 pt-4 border-t border-sky-200/10">
                            {project.links.github && (
                              <a
                                href={project.links.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7dd8f8] hover:text-white transition-colors"
                              >
                                <Code size={14} />
                                <span>GitHub</span>
                                <ArrowUpRight size={13} />
                              </a>
                            )}
                            {project.links.demo && (
                              <a
                                href={project.links.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#fdba74] hover:text-white transition-colors"
                              >
                                <ExternalLink size={14} />
                                <span>Live Demo</span>
                                <ArrowUpRight size={13} />
                              </a>
                            )}
                            {project.links.video && (
                              <a
                                href={project.links.video}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                              >
                                <Play size={14} />
                                <span>Video</span>
                                <ArrowUpRight size={13} />
                              </a>
                            )}
                          </div>
                        )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}

        {/* Numbered Project Ledger Table */}
        <div className="rounded-xl border border-sky-200/10 bg-card/40 overflow-hidden">
          <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 border-b border-sky-200/10 font-mono text-[11px] uppercase tracking-widest text-slate-500">
            <span className="col-span-1">#</span>
            <span className="col-span-4">Title</span>
            <span className="col-span-3">Role</span>
            <span className="col-span-2">Platform</span>
            <span className="col-span-2 text-right">Status</span>
          </div>

          <div className="divide-y divide-sky-200/10">
            {filteredProjects.map((project, idx) => {
              const isExpanded = expandedId === project.id
              const isWarm = project.statusTone === 'amber'
              return (
                <div key={project.id}>
                  <button
                    type="button"
                    onClick={() => toggleRow(project.id)}
                    aria-expanded={isExpanded}
                    className="w-full text-left grid grid-cols-12 gap-3 md:gap-4 items-center px-4 sm:px-6 py-5 hover:bg-sky-300/[0.045] transition-colors cursor-pointer group"
                  >
                    <span className="col-span-2 md:col-span-1 font-mono text-xs text-[#7dd8f8]">
                      0{idx + 1}
                    </span>

                    <div className="col-span-8 md:col-span-4">
                      <div className="text-base sm:text-lg font-semibold text-slate-100 group-hover:text-[#7dd8f8] transition-colors">
                        {project.title}
                      </div>
                      <div className="md:hidden text-xs text-slate-400 mt-0.5">
                        {project.role} · {project.platform}
                      </div>
                    </div>

                    <span className="hidden md:block col-span-3 text-sm text-slate-400">
                      {project.role}
                    </span>

                    <span className="hidden md:block col-span-2 font-mono text-xs text-slate-400">
                      {project.platform}
                    </span>

                    <div className="col-span-2 flex items-center justify-end gap-2">
                      <span
                        className={`hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider ${
                          isWarm ? 'text-[#fdba74]' : 'text-[#7dd8f8]'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isWarm ? 'bg-[#fb923c]' : 'bg-[#7dd8f8]'
                          }`}
                        />
                        {project.status}
                      </span>
                      <ChevronDown
                        size={16}
                        className={`text-slate-500 transition-transform ${
                          isExpanded ? 'rotate-180 text-[#7dd8f8]' : ''
                        }`}
                      />
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-4 sm:px-6 pb-6 pt-1 bg-[#090f17]/70 border-t border-sky-200/10">
                      <div className="md:pl-[8.333%] space-y-4">
                        <p className="text-sm text-slate-300 leading-relaxed max-w-3xl">
                          {project.description}
                        </p>
                        <ul className="space-y-1.5 text-sm text-slate-400">
                          {project.achievements.map((item) => (
                            <li key={item} className="flex gap-2">
                              <span
                                className={
                                  isWarm ? 'text-[#fb923c]' : 'text-[#7dd8f8]'
                                }
                              >
                                •
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 rounded border border-sky-200/12 bg-white/[0.03] font-mono text-[11px] text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        {project.links &&
                          (project.links.github ||
                            project.links.demo ||
                            project.links.video) && (
                            <div className="flex flex-wrap gap-4 pt-1">
                              {project.links.github && (
                                <a
                                  href={project.links.github}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#7dd8f8] hover:text-white"
                                >
                                  <Code size={13} />
                                  GitHub
                                  <ArrowUpRight size={12} />
                                </a>
                              )}
                              {project.links.demo && (
                                <a
                                  href={project.links.demo}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#fdba74] hover:text-white"
                                >
                                  <ExternalLink size={13} />
                                  Live Demo
                                  <ArrowUpRight size={12} />
                                </a>
                              )}
                              {project.links.video && (
                                <a
                                  href={project.links.video}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-slate-300 hover:text-white"
                                >
                                  <Play size={13} />
                                  Video
                                  <ArrowUpRight size={12} />
                                </a>
                              )}
                            </div>
                          )}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* GitHub subtle link bar */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-2 font-mono text-xs text-slate-400">
          <span>
            Public repositories &amp; local AI experiments are continuously added.
          </span>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#7dd8f8] hover:text-[#fdba74] transition-colors uppercase tracking-wider shrink-0"
          >
            <span>Explore github.com/jahidjay</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </div>
  )
}
