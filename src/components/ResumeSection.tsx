import { motion } from 'motion/react';
import { FileText, Download, ArrowUpRight, GraduationCap, Code2, Award } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function ResumeSection() {
  return (
    <section id="resume" className="relative py-20 sm:py-24">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="glass-surface rounded-3xl p-7 sm:p-10 lg:p-12 relative overflow-hidden"
        >
          {/* Subtle ambient highlight */}
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-[90px] opacity-25 pointer-events-none"
            style={{ backgroundColor: 'var(--accent-primary)' }}
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Summary Column */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span
                  className="text-xs font-mono-num uppercase tracking-[0.2em] block mb-2"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  Curriculum Vitae
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F6F5F4]">
                  Resume &amp; Academic Profile
                </h2>
              </div>

              <p className="text-[15px] text-[#F6F5F4]/70 leading-relaxed max-w-[60ch]">
                First-year CSE (AI &amp; ML) student building practical web applications and AI-assisted tools, with hands-on experience taking personal projects from idea to deployment.
              </p>

              {/* Verified Resume Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl p-4 bg-white/[0.025] border border-white/[0.07]">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F6F5F4]/60 mb-1.5">
                    <GraduationCap className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                    <span>Education</span>
                  </div>
                  <div className="text-sm font-semibold text-[#F6F5F4] leading-snug">
                    {PERSONAL_INFO.education.degree}
                  </div>
                  <div className="mt-1 text-xs text-[#F6F5F4]/55">
                    {PERSONAL_INFO.education.institution} · {PERSONAL_INFO.education.status}
                  </div>
                </div>

                <div className="rounded-2xl p-4 bg-white/[0.025] border border-white/[0.07]">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F6F5F4]/60 mb-1.5">
                    <Award className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                    <span>Hackathon Focus</span>
                  </div>
                  <div className="text-sm font-semibold text-[#F6F5F4] leading-snug">
                    Smart India Hackathon · IBM x SkillBuild
                  </div>
                  <div className="mt-1 text-xs text-[#F6F5F4]/55">
                    CycloneX AI/ML concept · IIT Kharagpur participation
                  </div>
                </div>
              </div>
            </div>

            {/* Right Action Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl p-6 sm:p-7 bg-[#050508]/85 border border-white/[0.1] flex flex-col justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
                    <FileText className="w-6 h-6" style={{ color: 'var(--accent-primary)' }} />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#F6F5F4]">
                      Saikat Mondal — Resume
                    </h3>
                    <p className="mt-1 text-xs text-[#F6F5F4]/55">
                      PDF Document · Education, Technical Skills, Selected Projects &amp; Hackathons
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-[#F6F5F4]/60 py-2.5 px-3.5 rounded-xl bg-white/[0.025] border border-white/[0.06]">
                  <Code2 className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />
                  <span className="truncate">
                    Python · C · JS · React · TypeScript · Supabase · n8n
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                  <a
                    href={PERSONAL_INFO.resumeUrl}
                    download={PERSONAL_INFO.resumeFileName}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                    style={{
                      backgroundColor: 'var(--accent-primary)',
                      boxShadow: '0 10px 28px var(--accent-glow)',
                    }}
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Resume</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-[#F6F5F4] bg-white/[0.04] border border-white/[0.12] hover:bg-white/[0.09] hover:border-white/25 transition-all duration-200 whitespace-nowrap shrink-0"
                  >
                    <span>Open PDF</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
