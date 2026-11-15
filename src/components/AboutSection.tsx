import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Cpu, Workflow, Compass, Globe } from 'lucide-react';
import { PERSONAL_INFO, ABOUT_HIGHLIGHTS } from '../data/portfolioData';

const ABOUT_IDENTITIES = [
  'Student Developer.',
  'Problem Solver.',
  'Creator.',
  'Technology Enthusiast.',
];

const LANGUAGE_SCRIPTS: Record<string, string> = {
  English: 'EN',
  Hindi: 'हिन्दी',
  Bengali: 'বাংলা',
};

export function AboutSection() {
  const [identityIdx, setIdentityIdx] = useState(0);
  const [portraitError, setPortraitError] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIdentityIdx((prev) => (prev + 1) % ABOUT_IDENTITIES.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  const renderIcon = (name: (typeof ABOUT_HIGHLIGHTS)[number]['iconName']) => {
    switch (name) {
      case 'terminal':
        return <Terminal className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />;
      case 'cpu':
        return <Cpu className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />;
      case 'workflow':
        return <Workflow className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />;
      case 'compass':
        return <Compass className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />;
    }
  };

  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Portrait Composition */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-[440px] aspect-[3/4] mx-auto my-auto rounded-3xl glass-surface overflow-hidden flex items-end justify-center px-4 pt-6 pb-0">
              {/* Deep blue orb behind portrait */}
              <div
                aria-hidden="true"
                className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full blur-[55px] opacity-65 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(0, 86, 255, 0.45) 0%, rgba(79, 59, 235, 0.22) 55%, transparent 80%)',
                }}
              />
              {/* Subtle orbital ring */}
              <div
                aria-hidden="true"
                className="absolute w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] top-[46%] left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07] pointer-events-none"
              />

              {!portraitError ? (
                <img
                  src={PERSONAL_INFO.portraitSrc}
                  alt="Saikat Mondal — About Portrait"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitError(true)}
                  className="relative z-10 w-full h-full object-contain object-bottom scale-[1.06] origin-bottom portrait-mask drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)] transition-transform duration-500 hover:scale-[1.08]"
                />
              ) : (
                <div className="relative z-10 flex flex-col items-center justify-center my-auto">
                  <span className="font-heading text-6xl font-black text-[#F6F5F4]">
                    SM
                  </span>
                </div>
              )}

              {/* Subtle bottom caption */}
              <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#030305]/85 border border-white/[0.08] backdrop-blur-md text-xs">
                <span className="font-medium text-[#F6F5F4]/85">
                  Brainware University
                </span>
                <span className="text-[#F6F5F4]/50">B.Tech CSE (AI & ML)</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Story, Expertise Highlights, Quote & Languages */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center gap-6"
          >
            {/* Heading + Rotating Identity Row */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h2 className="font-heading text-[clamp(2.5rem,5vw,4.25rem)] font-black tracking-[-0.03em] leading-[0.95] text-[#F6F5F4]">
                ABOUT{' '}
                <span style={{ color: 'var(--accent-primary)' }}>ME.</span>
              </h2>

              <div className="flex flex-col gap-2 min-w-[200px] pb-1">
                <div className="relative h-6 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ABOUT_IDENTITIES[identityIdx]}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="text-sm font-semibold text-[#F6F5F4]/85 block"
                    >
                      {ABOUT_IDENTITIES[identityIdx]}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span
                  className="block w-10 h-[2px] rounded-full"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    boxShadow: '0 0 10px var(--accent-glow)',
                  }}
                />
              </div>
            </div>

            {/* Static Verified Identity Line */}
            <p className="text-sm font-medium text-[#F6F5F4]/75 tracking-wide">
              {PERSONAL_INFO.aboutIdentity}
            </p>

            {/* Biography */}
            <div className="space-y-3.5 text-[15px] text-[#F6F5F4]/70 leading-[1.7] max-w-[65ch]">
              {PERSONAL_INFO.aboutBio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* 4 Expertise Highlight Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {ABOUT_HIGHLIGHTS.map((card) => (
                <div
                  key={card.id}
                  className="rounded-2xl p-4 bg-[#0A0A0E]/65 border border-white/[0.07] hover:border-white/[0.16] transition-all duration-200 hover:-translate-y-0.5 flex flex-col gap-2"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center shrink-0">
                      {renderIcon(card.iconName)}
                    </div>
                    <h3 className="font-heading text-xs sm:text-[13px] font-bold tracking-wider uppercase text-[#F6F5F4]">
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-[13px] text-[#F6F5F4]/65 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Prominent Personal Quote (hairline border, no thick left stripe) */}
            <blockquote className="rounded-2xl p-5 sm:p-6 bg-white/[0.025] border border-white/[0.08] flex flex-col gap-2">
              <span
                aria-hidden="true"
                className="font-heading text-3xl leading-none font-bold"
                style={{ color: 'var(--accent-primary)' }}
              >
                &ldquo;
              </span>
              <p className="font-heading text-lg sm:text-xl font-semibold text-[#F6F5F4] leading-snug">
                {PERSONAL_INFO.aboutQuote}
              </p>
            </blockquote>

            {/* Languages I Speak (Minimal indicators, no fabricated fluency ratings) */}
            <div className="pt-1">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F6F5F4]/60 mb-3">
                <Globe className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                <span>Languages I Speak</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {PERSONAL_INFO.languages.map((lang) => (
                  <div
                    key={lang}
                    className="rounded-xl px-4 py-3 bg-[#0A0A0E]/55 border border-white/[0.07] flex items-center justify-between gap-2"
                  >
                    <span className="text-sm font-medium text-[#F6F5F4]">
                      {lang}
                    </span>
                    <span
                      className="text-xs font-mono-num opacity-75"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      {LANGUAGE_SCRIPTS[lang]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
