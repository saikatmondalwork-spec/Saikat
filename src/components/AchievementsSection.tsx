import { motion } from 'motion/react';
import { Trophy, Cpu, GraduationCap, MapPin, Users } from 'lucide-react';
import { ACHIEVEMENTS, type AchievementItem } from '../data/portfolioData';

function AchievementIcon({ name }: { name: AchievementItem['iconName'] }) {
  const props = {
    className: 'w-5 h-5',
    style: { color: 'var(--accent-primary)' },
  };
  switch (name) {
    case 'trophy':
      return <Trophy {...props} />;
    case 'cpu':
      return <Cpu {...props} />;
    case 'graduation':
      return <GraduationCap {...props} />;
    case 'map':
      return <MapPin {...props} />;
    case 'users':
      return <Users {...props} />;
  }
}

export function AchievementsSection() {
  return (
    <section id="achievements" className="relative py-16 sm:py-24">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <span
            className="text-xs font-mono-num uppercase tracking-[0.2em] block mb-2"
            style={{ color: 'var(--accent-primary)' }}
          >
            Experience &amp; Hackathons
          </span>
          <h2 className="font-heading text-2xl sm:text-4xl font-extrabold tracking-tight text-[#F6F5F4] text-balance">
            Key Milestones &amp; Achievements
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-surface rounded-2xl p-6 flex flex-col justify-between gap-4 transition-all duration-200 hover:border-white/[0.15] hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center shrink-0">
                    <AchievementIcon name={item.iconName} />
                  </div>
                  <span className="text-xs font-mono-num text-[#F6F5F4]/40">
                    {item.index}
                  </span>
                </div>

                <div className="text-xs text-[#F6F5F4]/55 mb-1">
                  {item.subtitle} · {item.contextLabel}
                </div>

                <h3 className="font-heading text-lg font-bold text-[#F6F5F4] leading-snug">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-[14px] text-[#F6F5F4]/68 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
