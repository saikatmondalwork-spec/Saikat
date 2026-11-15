import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Menu, X, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'interests', label: 'Interests' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const scrollPos = window.scrollY + window.innerHeight * 0.32;
      let current = 'hero';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            current = item.id;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#030305]/80 backdrop-blur-xl border-b border-white/[0.06] shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hero');
            }}
            className="font-heading text-xl sm:text-[22px] font-extrabold tracking-tight text-[#F6F5F4] whitespace-nowrap shrink-0 transition-opacity hover:opacity-85"
          >
            SAIKAT<span style={{ color: 'var(--accent-primary)' }}>.</span>
          </a>

          {/* Zone 2: Centered Pill-Track Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 p-1.5 rounded-full bg-white/[0.03] border border-white/[0.07] backdrop-blur-md"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`relative px-4 py-1.5 text-[13.5px] font-medium rounded-full transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#F6F5F4]'
                      : 'text-[#F6F5F4]/65 hover:text-[#F6F5F4]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full -z-10"
                      style={{
                        background:
                          'linear-gradient(135deg, rgba(0, 86, 255, 0.28) 0%, rgba(79, 59, 235, 0.28) 100%)',
                        border: '1px solid rgba(255, 255, 255, 0.14)',
                        boxShadow: '0 4px 20px var(--accent-soft)',
                      }}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action (Resume) + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full text-[13.5px] font-semibold text-[#F6F5F4] bg-white/[0.04] border border-white/[0.1] hover:border-[var(--accent-primary)] hover:bg-[var(--accent-soft)] transition-all duration-200 whitespace-nowrap shrink-0 group"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/[0.04] border border-white/[0.08] text-[#F6F5F4] transition-colors hover:bg-white/[0.08]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 md:hidden bg-[#030305]/95 backdrop-blur-2xl pt-24 pb-10 px-6 flex flex-col justify-between"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className={`flex items-center justify-between px-4 py-3.5 rounded-2xl font-heading text-2xl font-semibold transition-colors ${
                      isActive
                        ? 'bg-white/[0.06] text-[#F6F5F4] border border-white/[0.1]'
                        : 'text-[#F6F5F4]/70 hover:text-[#F6F5F4] hover:bg-white/[0.03]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs font-mono-num text-[#F6F5F4]/40">
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}
            </nav>

            <div className="flex flex-col gap-3 pt-6 border-t border-white/[0.08]">
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-full text-sm font-semibold text-white transition-all"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              >
                <ArrowUpRight className="w-4 h-4" />
                <span>View Resume PDF</span>
              </a>
              <a
                href={PERSONAL_INFO.resumeUrl}
                download={PERSONAL_INFO.resumeFileName}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-full text-sm font-medium text-[#F6F5F4] bg-white/[0.04] border border-white/[0.1]"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
