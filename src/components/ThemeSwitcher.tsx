import { useState, useEffect, useRef } from 'react';
import { Palette } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ACCENT_THEMES } from '../data/portfolioData';

export function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState('blue');
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const applyTheme = (theme: (typeof ACCENT_THEMES)[number]) => {
    setActiveId(theme.id);
    const root = document.documentElement;
    root.style.setProperty('--accent-primary', theme.primary);
    root.style.setProperty('--accent-deep', theme.deep);
    root.style.setProperty('--accent-violet', theme.violet);

    const r = parseInt(theme.primary.slice(1, 3), 16);
    const g = parseInt(theme.primary.slice(3, 5), 16);
    const b = parseInt(theme.primary.slice(5, 7), 16);
    root.style.setProperty('--accent-glow', `rgba(${r}, ${g}, ${b}, 0.35)`);
    root.style.setProperty('--accent-soft', `rgba(${r}, ${g}, ${b}, 0.14)`);
  };

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: 12, scale: 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 12, scale: 0.94 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2 px-3 py-2 rounded-full bg-[#0A0A0E]/90 border border-white/[0.1] backdrop-blur-xl shadow-2xl"
          >
            {ACCENT_THEMES.map((theme) => {
              const isSelected = theme.id === activeId;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => applyTheme(theme)}
                  aria-label={`Switch accent theme to ${theme.name}`}
                  title={theme.name}
                  className={`w-6 h-6 rounded-full transition-transform duration-200 ${
                    isSelected
                      ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-[#0A0A0E]'
                      : 'hover:scale-110 opacity-80 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: theme.primary }}
                />
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Toggle accent color switcher"
        aria-expanded={open}
        className="w-11 h-11 rounded-full bg-[#0A0A0E]/85 border border-white/[0.1] backdrop-blur-xl text-[#F6F5F4]/80 hover:text-[#F6F5F4] hover:border-white/25 flex items-center justify-center shadow-xl transition-all duration-200"
      >
        <Palette className="w-4 h-4" />
      </button>
    </div>
  );
}
