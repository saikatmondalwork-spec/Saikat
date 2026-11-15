import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'motion/react';
import {
  Trophy,
  Flame,
  Gamepad2,
  BookOpen,
  Lightbulb,
  Mic,
  Crown,
  ChevronDown,
} from 'lucide-react';
import { INTERESTS, type InterestItem } from '../data/portfolioData';

function InterestIcon({ name, color }: { name: InterestItem['iconName']; color: string }) {
  const props = { className: 'w-6 h-6', style: { color } };
  switch (name) {
    case 'football':
      return <Trophy {...props} />;
    case 'cooking':
      return <Flame {...props} />;
    case 'gaming':
      return <Gamepad2 {...props} />;
    case 'literature':
      return <BookOpen {...props} />;
    case 'philosophy':
      return <Lightbulb {...props} />;
    case 'comedy':
      return <Mic {...props} />;
    case 'chess':
      return <Crown {...props} />;
  }
}

function InterestArtwork({ name, color }: { name: InterestItem['iconName']; color: string }) {
  switch (name) {
    case 'chess':
      return (
        <svg viewBox="0 0 120 120" fill="none" stroke={color} className="w-28 h-28 opacity-25">
          <rect x="16" y="16" width="88" height="88" rx="6" strokeWidth="1.2" />
          <line x1="38" y1="16" x2="38" y2="104" strokeWidth="0.8" />
          <line x1="60" y1="16" x2="60" y2="104" strokeWidth="0.8" />
          <line x1="82" y1="16" x2="82" y2="104" strokeWidth="0.8" />
          <line x1="16" y1="38" x2="104" y2="38" strokeWidth="0.8" />
          <line x1="16" y1="60" x2="104" y2="60" strokeWidth="0.8" />
          <line x1="16" y1="82" x2="104" y2="82" strokeWidth="0.8" />
          <circle cx="49" cy="49" r="6" fill={color} />
          <circle cx="71" cy="71" r="6" strokeWidth="1.4" />
        </svg>
      );
    case 'football':
      return (
        <svg viewBox="0 0 120 120" fill="none" stroke={color} className="w-28 h-28 opacity-25">
          <rect x="12" y="20" width="96" height="80" rx="4" strokeWidth="1.2" />
          <line x1="60" y1="20" x2="60" y2="100" strokeWidth="1" />
          <circle cx="60" cy="60" r="16" strokeWidth="1" />
          <rect x="12" y="42" width="16" height="36" strokeWidth="1" />
          <rect x="92" y="42" width="16" height="36" strokeWidth="1" />
        </svg>
      );
    case 'literature':
      return (
        <svg viewBox="0 0 120 120" fill="none" stroke={color} className="w-28 h-28 opacity-25">
          <path
            d="M 60 95 C 42 95 22 83 16 77 L 16 25 C 22 31 42 42 60 42 C 78 42 98 31 104 25 L 104 77 C 98 83 78 95 60 95 Z"
            strokeWidth="1.3"
          />
          <line x1="60" y1="42" x2="60" y2="95" strokeWidth="1.2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 120" fill="none" stroke={color} className="w-28 h-28 opacity-25">
          <circle cx="60" cy="60" r="42" strokeWidth="1.1" strokeDasharray="5 5" />
          <circle cx="60" cy="60" r="24" strokeWidth="1.2" />
          <circle cx="60" cy="60" r="5" fill={color} />
        </svg>
      );
  }
}

export function InterestsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const floatY = useTransform(scrollYProgress, [0, 1], [35, -35]);

  return (
    <section ref={sectionRef} id="interests" className="relative py-24 sm:py-28 overflow-hidden">
      {/* Subtle Scroll-Parallax Decorative Floating Artwork */}
      <motion.div
        aria-hidden="true"
        style={{ y: shouldReduceMotion ? 0 : floatY }}
        className="hidden lg:block absolute top-12 right-10 pointer-events-none opacity-20"
      >
        <svg viewBox="0 0 140 140" fill="none" stroke="currentColor" className="w-36 h-36 text-[#F6F5F4]/35">
          <circle cx="70" cy="70" r="58" strokeWidth="0.9" strokeDasharray="6 6" />
          <polygon points="70,22 112,96 28,96" strokeWidth="0.9" />
        </svg>
      </motion.div>

      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 relative z-10">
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
              Life Outside Technology
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F6F5F4] text-balance">
              Beyond The Code
            </h2>
          </div>

          <p className="text-sm text-[#F6F5F4]/60 max-w-[42ch]">
            Perspectives, discipline, and creative habits outside software that shape how I think and build.
          </p>
        </motion.div>

        {/* Desktop Horizontal Expanding Accordion */}
        <div className="hidden lg:flex w-full h-[300px] gap-3.5 items-stretch">
          {INTERESTS.map((interest, idx) => {
            const isActive = activeIndex === idx;
            return (
              <div
                key={interest.id}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                aria-label={`Explore interest: ${interest.title}`}
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                style={{
                  flex: isActive ? 3.5 : 0.7,
                  transition:
                    'flex 500ms cubic-bezier(0.16, 1, 0.3, 1), border-color 300ms ease, background 300ms ease, box-shadow 350ms ease',
                  background: isActive
                    ? `linear-gradient(135deg, ${interest.accentColor}26 0%, rgba(10, 10, 16, 0.9) 70%)`
                    : `linear-gradient(135deg, ${interest.accentColor}10 0%, rgba(12, 12, 18, 0.55) 100%)`,
                  boxShadow: isActive
                    ? `0 20px 50px rgba(0, 0, 0, 0.5), 0 0 32px ${interest.accentColor}28`
                    : '0 12px 32px rgba(0, 0, 0, 0.35)',
                }}
                className={`relative rounded-[26px] border backdrop-blur-2xl overflow-hidden flex ${
                  isActive
                    ? 'border-white/[0.18] cursor-default'
                    : 'border-white/[0.08] hover:border-white/[0.2] cursor-pointer items-center justify-center'
                }`}
              >
                {!isActive ? (
                  <div className="h-full w-full flex flex-col items-center justify-between py-6 px-2 select-none">
                    <span className="font-mono-num text-[11px] text-[#F6F5F4]/45">
                      {interest.index}
                    </span>

                    <div className="w-11 h-11 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center shrink-0">
                      <InterestIcon name={interest.iconName} color={interest.accentColor} />
                    </div>

                    <span
                      className="font-heading text-xs font-bold tracking-wider text-[#F6F5F4]/70 whitespace-nowrap"
                      style={{
                        writingMode: 'vertical-rl',
                        transform: 'rotate(180deg)',
                      }}
                    >
                      {interest.title}
                    </span>
                  </div>
                ) : (
                  <motion.div
                    key={interest.id}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full p-7 flex items-center justify-between gap-6 relative"
                  >
                    <div className="flex flex-col justify-between h-full max-w-[440px] z-10">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-2xl bg-white/[0.04] border border-white/[0.1] flex items-center justify-center shrink-0">
                          <InterestIcon name={interest.iconName} color={interest.accentColor} />
                        </div>
                        <div>
                          <span className="text-[11px] font-mono-num text-[#F6F5F4]/45 block">
                            {interest.index}
                          </span>
                          <h3 className="font-heading text-2xl font-extrabold text-[#F6F5F4]">
                            {interest.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-[15px] text-[#F6F5F4]/75 leading-relaxed">
                        {interest.description}
                      </p>

                      <div className="flex items-center gap-2 text-xs font-mono-num text-[#F6F5F4]/45">
                        <span
                          className="w-6 h-[2px] rounded-full"
                          style={{ backgroundColor: interest.accentColor }}
                        />
                        <span>Personal Interest</span>
                      </div>
                    </div>

                    <div className="shrink-0 pr-2 pointer-events-none">
                      <InterestArtwork name={interest.iconName} color={interest.accentColor} />
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile & Tablet Expandable Interest Cards */}
        <div className="flex flex-col gap-3 lg:hidden">
          {INTERESTS.map((interest, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div
                key={interest.id}
                className="rounded-2xl border border-white/[0.08] bg-[#0A0A0E]/65 backdrop-blur-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left min-h-[64px]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
                      <InterestIcon name={interest.iconName} color={interest.accentColor} />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-mono-num text-[#F6F5F4]/45 block">
                        {interest.index}
                      </span>
                      <h3 className="font-heading text-lg font-bold text-[#F6F5F4] truncate">
                        {interest.title}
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
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 pt-1 text-sm text-[#F6F5F4]/72 leading-relaxed border-t border-white/[0.06]">
                        {interest.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
