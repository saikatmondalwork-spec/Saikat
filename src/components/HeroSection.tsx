import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { ArrowUpRight, Briefcase, MapPin } from 'lucide-react';
import { PERSONAL_INFO, HERO_STATS } from '../data/portfolioData';

function AnimatedStatValue({
  value,
  isNumeric,
}: {
  value: number | string;
  isNumeric: boolean;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState<number | string>(isNumeric ? 0 : value);

  useEffect(() => {
    if (!inView || !isNumeric || typeof value !== 'number') {
      if (!isNumeric) setDisplay(value);
      return;
    }

    let frame = 0;
    const totalFrames = 28;
    const timer = setInterval(() => {
      frame += 1;
      const progress = Math.min(frame / totalFrames, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (frame >= totalFrames) {
        setDisplay(value);
        clearInterval(timer);
      }
    }, 24);

    return () => clearInterval(timer);
  }, [inView, isNumeric, value]);

  return (
    <span ref={ref} className="font-heading font-extrabold tabular-nums">
      {display}
    </span>
  );
}

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [portraitError, setPortraitError] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.rotatingRoles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-10 sm:pt-28 sm:pb-12 overflow-hidden"
    >
      <div className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 flex-1 flex flex-col justify-center">
        {/* Two-column editorial split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-stretch">
          {/* Left Column: Typography & Primary Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left z-10 py-4 lg:py-8">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-[13px] font-mono-num tracking-[0.22em] text-[#F6F5F4]/60 mb-3"
            >
              {PERSONAL_INFO.introKicker}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading text-[clamp(2.85rem,6.5vw,5.25rem)] font-black tracking-[-0.03em] leading-[0.98] text-[#F6F5F4] text-balance"
            >
              Saikat{' '}
              <span
                className="inline-block"
                style={{
                  color: 'var(--accent-primary)',
                  textShadow: '0 0 38px var(--accent-glow)',
                }}
              >
                Mondal
              </span>
            </motion.h1>

            {/* Role Line + Animated Rotating Word */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-base sm:text-lg font-medium text-[#F6F5F4]/85"
            >
              <span>{PERSONAL_INFO.roleLine}</span>
              <span className="text-[#F6F5F4]/30" aria-hidden="true">
                /
              </span>
              <div className="relative h-7 min-w-[200px] overflow-hidden inline-flex items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={PERSONAL_INFO.rotatingRoles[roleIndex]}
                    initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="font-heading font-semibold tracking-tight"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    {PERSONAL_INFO.rotatingRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Short Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-[15px] sm:text-base text-[#F6F5F4]/70 leading-[1.7] max-w-[56ch]"
            >
              {PERSONAL_INFO.heroDescription}
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 group"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  boxShadow: '0 14px 36px var(--accent-glow)',
                }}
              >
                <span>View Resume</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold text-[#F6F5F4] bg-white/[0.03] border border-white/[0.12] hover:bg-white/[0.07] hover:border-white/30 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <Briefcase className="w-4 h-4 opacity-80" />
                <span>Explore Projects</span>
              </a>
            </motion.div>

            {/* Location & Academic Anchor */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#F6F5F4]/50"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
                <span>{PERSONAL_INFO.location}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>B.Tech CSE (AI & ML) · Brainware University</span>
            </motion.div>
          </div>

          {/* Right Column: Cinematic Portrait Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex items-center justify-center min-h-[380px] sm:min-h-[460px] lg:min-h-[540px]"
          >
            {/* Ambient Portrait Glow */}
            <div
              aria-hidden="true"
              className="absolute w-[310px] h-[310px] sm:w-[400px] sm:h-[400px] rounded-full blur-[65px] animate-glow-pulse pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle, rgba(0, 86, 255, 0.42) 0%, rgba(79, 59, 235, 0.25) 48%, transparent 78%)',
              }}
            />

            {/* Subtle Decorative Orbital Rings */}
            <div
              aria-hidden="true"
              className="absolute w-[300px] h-[300px] sm:w-[390px] sm:h-[390px] rounded-full border border-white/[0.08] animate-spin-slow pointer-events-none"
              style={{ borderStyle: 'dashed' }}
            />
            <div
              aria-hidden="true"
              className="absolute w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] rounded-full border pointer-events-none"
              style={{ borderColor: 'rgba(0, 86, 255, 0.2)' }}
            />

            {/* Portrait Frame */}
            <div className="relative z-10 w-full max-w-[400px] h-[380px] sm:h-[460px] lg:h-[510px] flex items-end justify-center group">
              {!portraitError ? (
                <img
                  src={PERSONAL_INFO.portraitSrc}
                  alt="Saikat Mondal — Student Developer Portrait"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitError(true)}
                  className="w-full h-full object-contain object-bottom portrait-mask drop-shadow-[0_24px_50px_rgba(0,0,0,0.85)] transition-transform duration-500 ease-out group-hover:-translate-y-1.5"
                />
              ) : (
                <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-full glass-surface flex flex-col items-center justify-center mb-12">
                  <span className="font-heading text-6xl font-black tracking-tight text-[#F6F5F4]">
                    SM
                  </span>
                  <span className="mt-2 text-xs font-mono-num text-[#F6F5F4]/55">
                    Saikat Mondal
                  </span>
                </div>
              )}

              {/* Minimal Corner Role Labels */}
              <div className="absolute bottom-4 left-2 right-2 sm:left-0 sm:right-0 flex items-center justify-between px-4 py-2.5 rounded-2xl bg-[#0A0A0E]/75 border border-white/[0.08] backdrop-blur-xl">
                <div>
                  <div className="text-[11px] font-mono-num uppercase tracking-wider text-[#F6F5F4]/45">
                    Focus
                  </div>
                  <div className="text-xs sm:text-[13px] font-semibold text-[#F6F5F4]">
                    Software · AI · Web
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] font-mono-num uppercase tracking-wider text-[#F6F5F4]/45">
                    Identity
                  </div>
                  <div
                    className="text-xs sm:text-[13px] font-semibold"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    Student Builder
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Verified Hero Statistics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 lg:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="glass-surface rounded-2xl px-5 py-4 flex flex-col justify-between transition-colors duration-200 hover:border-white/[0.14]"
            >
              <div
                className="text-2xl sm:text-3xl font-heading font-extrabold tracking-tight"
                style={{ color: 'var(--accent-primary)' }}
              >
                <AnimatedStatValue value={stat.value} isNumeric={stat.isNumeric} />
              </div>
              <div className="mt-1 text-xs sm:text-[13px] font-medium text-[#F6F5F4]/65">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Minimal Scroll-Down Indicator */}
      <div className="mt-8 flex justify-center">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('about');
          }}
          aria-label="Scroll down to About section"
          className="inline-flex flex-col items-center gap-2 text-[#F6F5F4]/50 hover:text-[#F6F5F4] transition-colors group"
        >
          <span className="w-6 h-10 rounded-full border border-white/20 flex justify-center pt-2 group-hover:border-white/40 transition-colors">
            <span
              className="w-1 h-2 rounded-full animate-scroll-wheel"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            />
          </span>
          <span className="text-[11px] font-mono-num tracking-[0.2em] uppercase">
            Scroll Down
          </span>
        </a>
      </div>
    </section>
  );
}
