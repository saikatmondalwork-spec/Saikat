import { motion } from 'motion/react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { ProjectAccordion } from './ProjectAccordion';

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <span
              className="text-xs font-mono-num uppercase tracking-[0.2em] block mb-2"
              style={{ color: 'var(--accent-primary)' }}
            >
              Selected Work
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F6F5F4] text-balance">
              Featured Projects
            </h2>
          </div>

          <p className="text-sm text-[#F6F5F4]/60 max-w-[42ch]">
            Hover or select any project panel to inspect its architecture, technologies, and live deployment.
          </p>
        </motion.div>

        <ProjectAccordion projects={FEATURED_PROJECTS} />
      </div>
    </section>
  );
}
