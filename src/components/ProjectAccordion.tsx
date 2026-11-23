import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  Github,
  ChevronDown,
  Map,
  Heart,
  Bug,
  Stethoscope,
  Music,
  FileArchive,
  Cake,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectPreviewVisual } from './ProjectPreviewVisual';

function ProjectIcon({ type }: { type: ProjectItem['previewType'] }) {
  const props = {
    className: 'w-6 h-6',
    style: { color: 'var(--accent-primary)' },
  };
  switch (type) {
    case 'daymark':
      return <Cake {...props} />;
    case 'naradx':
      return <Map {...props} />;
    case 'luma':
      return <Heart {...props} />;
    case 'bugpilot':
      return <Bug {...props} />;
    case 'doctor':
      return <Stethoscope {...props} />;
    case 'disha':
      return <Music {...props} />;
    case 'compressor':
      return <FileArchive {...props} />;
  }
}

export function ProjectAccordion({ projects }: { projects: ProjectItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <>
      {/* Desktop Horizontal Expanding Accordion */}
      <div className="hidden lg:flex w-full h-[500px] gap-3 xl:gap-3.5 items-stretch">
        {projects.map((project, idx) => {
          const isActive = activeIndex === idx;
          return (
            <div
              key={project.id}
              role="button"
              tabIndex={0}
              aria-expanded={isActive}
              aria-label={`Select project ${project.title}`}
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveIndex(idx);
                }
              }}
              style={{
                flex: isActive ? 4.6 : 0.6,
                transition:
                  'flex 520ms cubic-bezier(0.16, 1, 0.3, 1), border-color 300ms ease, background 300ms ease, box-shadow 350ms ease',
                background: isActive
                  ? `linear-gradient(135deg, ${project.accentTint} 0%, rgba(12, 12, 18, 0.92) 60%)`
                  : 'rgba(18, 18, 26, 0.52)',
                boxShadow: isActive
                  ? '0 24px 60px rgba(0, 0, 0, 0.55), 0 0 38px rgba(79, 59, 235, 0.22)'
                  : '0 16px 40px rgba(0, 0, 0, 0.4)',
              }}
              className={`relative rounded-[28px] border backdrop-blur-2xl overflow-hidden flex ${
                isActive
                  ? 'border-white/[0.18] cursor-default'
                  : 'border-white/[0.08] hover:border-white/[0.22] cursor-pointer items-center justify-center'
              }`}
            >
              {!isActive ? (
                /* Collapsed Vertical Capsule View */
                <div className="h-full w-full flex flex-col items-center justify-between py-7 px-2 select-none">
                  <span className="font-mono-num text-xs font-semibold text-[#F6F5F4]/45">
                    {project.index}
                  </span>

                  <div className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center shrink-0">
                    <ProjectIcon type={project.previewType} />
                  </div>

                  <span
                    className="font-heading text-sm font-bold tracking-wide text-[#F6F5F4]/75 whitespace-nowrap"
                    style={{
                      writingMode: 'vertical-rl',
                      transform: 'rotate(180deg)',
                    }}
                  >
                    {project.title}
                  </span>
                </div>
              ) : (
                /* Expanded Active Project Panel */
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.08 }}
                  className="w-full h-full p-7 xl:p-8 grid grid-cols-12 gap-6 items-center"
                >
                  {/* Details Left */}
                  <div className="col-span-7 flex flex-col justify-between h-full py-1">
                    <div>
                      <div className="flex items-center gap-3 text-xs font-mono-num text-[#F6F5F4]/55 mb-2">
                        <span style={{ color: 'var(--accent-primary)' }}>
                          {project.index}
                        </span>
                        <span aria-hidden="true">/</span>
                        <span>{project.category}</span>
                      </div>

                      <h3 className="font-heading text-2xl xl:text-3xl font-extrabold text-[#F6F5F4] tracking-tight">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-[13.5px] xl:text-[14px] text-[#F6F5F4]/72 leading-relaxed line-clamp-5">
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-4">
                      {/* Technology Tags (Clean unboxed / rectangular glass tags) */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md text-[11.5px] font-medium text-[#F6F5F4]/80 bg-white/[0.04] border border-white/[0.08]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                          style={{
                            backgroundColor: 'var(--accent-primary)',
                            boxShadow: '0 8px 24px var(--accent-glow)',
                          }}
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-[#F6F5F4] bg-white/[0.04] border border-white/[0.12] hover:bg-white/[0.09] hover:border-white/25 transition-all duration-200 whitespace-nowrap shrink-0"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>GitHub Source</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Preview Right */}
                  <div className="col-span-5 h-full max-h-[380px]">
                    <ProjectPreviewVisual type={project.previewType} />
                  </div>
                </motion.div>
              )}
            </div>
          );
        })}
      </div>

      {/* Mobile & Tablet Clean Expandable Card Layout */}
      <div className="flex flex-col gap-4 lg:hidden">
        {projects.map((project, idx) => {
          const isOpen = activeIndex === idx;
          return (
            <div
              key={project.id}
              className={`rounded-2xl border backdrop-blur-xl overflow-hidden transition-colors duration-200 ${
                isOpen
                  ? 'border-white/[0.16] bg-[#0E0E16]/85'
                  : 'border-white/[0.07] bg-[#0A0A0E]/55'
              }`}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left min-h-[68px]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
                    <ProjectIcon type={project.previewType} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono-num text-[#F6F5F4]/50 truncate">
                      {project.index} · {project.category}
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#F6F5F4] truncate">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <ChevronDown
                  className={`w-5 h-5 text-[#F6F5F4]/60 shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-1 space-y-4 border-t border-white/[0.06]">
                      <div className="h-[220px] sm:h-[250px] pt-3">
                        <ProjectPreviewVisual type={project.previewType} />
                      </div>

                      <p className="text-sm text-[#F6F5F4]/72 leading-relaxed">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md text-xs font-medium text-[#F6F5F4]/80 bg-white/[0.04] border border-white/[0.08]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white whitespace-nowrap shrink-0"
                          style={{ backgroundColor: 'var(--accent-primary)' }}
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-[#F6F5F4] bg-white/[0.04] border border-white/[0.12] whitespace-nowrap shrink-0"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>GitHub Source</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </>
  );
}
