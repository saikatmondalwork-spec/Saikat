import { motion } from 'motion/react';
import {
  Code2,
  Globe,
  Server,
  GitBranch,
  Sparkles,
  Workflow,
  PenTool,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';

function CategoryIcon({ name }: { name: SkillCategory['iconName'] }) {
  const iconProps = {
    className: 'w-5 h-5',
    style: { color: 'var(--accent-primary)' },
  };
  switch (name) {
    case 'code':
      return <Code2 {...iconProps} />;
    case 'globe':
      return <Globe {...iconProps} />;
    case 'server':
      return <Server {...iconProps} />;
    case 'git':
      return <GitBranch {...iconProps} />;
    case 'sparkles':
      return <Sparkles {...iconProps} />;
    case 'workflow':
      return <Workflow {...iconProps} />;
    case 'pen':
      return <PenTool {...iconProps} />;
  }
}

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <span
            className="text-xs font-mono-num uppercase tracking-[0.2em] block mb-2"
            style={{ color: 'var(--accent-primary)' }}
          >
            My Expertise
          </span>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F6F5F4] text-balance">
            Skills &amp; Technologies
          </h2>
          <p className="mt-3 text-[15px] text-[#F6F5F4]/65 max-w-[60ch]">
            Core languages, web frameworks, backend services, automation platforms, and AI tools used across my projects.
          </p>
        </motion.div>

        {/* Responsive Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-surface rounded-2xl p-6 flex flex-col justify-between gap-5 transition-all duration-200 hover:border-white/[0.14] hover:-translate-y-0.5 group"
            >
              <div>
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center shrink-0">
                    <CategoryIcon name={category.iconName} />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#F6F5F4]">
                      {category.title}
                    </h3>
                    {category.subtitle && (
                      <p className="text-xs text-[#F6F5F4]/50">
                        {category.subtitle}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-2 rounded-lg text-[13px] font-medium text-[#F6F5F4]/80 bg-white/[0.03] border border-white/[0.07] transition-all duration-200 group-hover:border-white/[0.11] hover:!bg-[var(--accent-primary)] hover:!text-white hover:!border-[var(--accent-primary)] whitespace-nowrap shrink-0"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
