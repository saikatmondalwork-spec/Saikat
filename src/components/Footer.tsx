import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import { SocialIcon } from './ContactSection';

const QUICK_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'interests', label: 'Interests' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative border-t border-white/[0.06] bg-[#010102]/90 backdrop-blur-lg">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-10 border-b border-white/[0.06]">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <div className="font-heading text-xl font-extrabold tracking-tight text-[#F6F5F4]">
              SAIKAT MONDAL<span style={{ color: 'var(--accent-primary)' }}>.</span>
            </div>
            <p className="text-sm text-[#F6F5F4]/60 max-w-[40ch] leading-relaxed">
              Building ideas into experiences through technology, curiosity and creativity.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <div className="text-xs font-mono-num uppercase tracking-wider text-[#F6F5F4]/45 mb-3">
              Navigation
            </div>
            <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-5 gap-y-2.5">
              {QUICK_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.id);
                  }}
                  className="text-sm text-[#F6F5F4]/65 hover:text-[#F6F5F4] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-[#F6F5F4]/85 hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Resume PDF</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </nav>
          </div>

          {/* Social Links & Back to Top */}
          <div className="md:col-span-3 flex flex-col md:items-end gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-white/[0.03] border border-white/[0.08] text-[#F6F5F4]/65 hover:text-white hover:border-[var(--accent-primary)] flex items-center justify-center transition-colors"
                >
                  <SocialIcon name={social.iconName} />
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-[#F6F5F4]/80 bg-white/[0.03] border border-white/[0.08] hover:border-white/25 hover:text-white transition-all cursor-pointer whitespace-nowrap shrink-0 self-start md:self-end"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F6F5F4]/45">
          <p>&copy; {year} Saikat Mondal. All rights reserved.</p>
          <p>{PERSONAL_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
}
