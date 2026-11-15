import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const pinY1 = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const pinY2 = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const pinY3 = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const pinY4 = useTransform(scrollYProgress, [0, 1], [0, 140]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || shouldReduceMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 768;
    const particleCount = isMobile ? 20 : 42;

    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      radius: Math.random() * 1.4 + 0.5,
      alpha: Math.random() * 0.35 + 0.1,
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(246, 245, 244, ${p.alpha})`;
        ctx.fill();
      }
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-[#030305]"
    >
      {/* Subtle radial depth gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0, 43, 128, 0.14) 0%, rgba(3, 3, 5, 0.85) 55%, #010102 100%)',
        }}
      />

      {/* Slowly floating blurred gradient orbs */}
      <div
        className="absolute -top-[18vw] -left-[12vw] w-[55vw] h-[55vw] max-w-[780px] max-h-[780px] rounded-full blur-[120px] opacity-35 animate-orb-slow"
        style={{
          background: 'radial-gradient(circle, var(--accent-primary) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-[28vh] -right-[14vw] w-[50vw] h-[50vw] max-w-[700px] max-h-[700px] rounded-full blur-[130px] opacity-30 animate-orb-reverse"
        style={{
          background: 'radial-gradient(circle, var(--accent-violet) 0%, transparent 70%)',
        }}
      />
      <div
        className="hidden md:block absolute -bottom-[15vw] left-[22vw] w-[42vw] h-[42vw] max-w-[580px] max-h-[580px] rounded-full blur-[130px] opacity-20 animate-orb-slow"
        style={{
          background: 'radial-gradient(circle, var(--accent-deep) 0%, transparent 72%)',
        }}
      />

      {/* Faint dotted-grid texture */}
      <div className="absolute inset-0 bg-dot-grid opacity-45" />

      {/* Ambient Particles Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-55" />

      {/* Subtle Floating Mood-Board Edge Elements (desktop only so edges never clutter mobile) */}
      <div className="hidden xl:block">
        {/* Chess Logic Board Edge Pin */}
        <motion.div
          style={{ y: shouldReduceMotion ? 0 : pinY1 }}
          className="absolute top-[20vh] left-[3.5%] w-24 p-3 rounded-xl border border-white/[0.05] bg-white/[0.015] backdrop-blur-sm text-white/25"
        >
          <div className="text-[10px] font-mono-num tracking-wider text-white/30 mb-2">
            logic · 01
          </div>
          <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" className="w-full h-auto">
            <rect x="6" y="6" width="68" height="68" rx="4" strokeWidth="1" opacity="0.6" />
            <line x1="28" y1="6" x2="28" y2="74" strokeWidth="0.8" opacity="0.3" />
            <line x1="52" y1="6" x2="52" y2="74" strokeWidth="0.8" opacity="0.3" />
            <line x1="6" y1="28" x2="74" y2="28" strokeWidth="0.8" opacity="0.3" />
            <line x1="6" y1="52" x2="74" y2="52" strokeWidth="0.8" opacity="0.3" />
            <circle cx="40" cy="40" r="6" fill="currentColor" opacity="0.45" />
            <path d="M 18 62 Q 40 38 62 18" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
          </svg>
        </motion.div>

        {/* Orbital Ring / Node Graph Pin */}
        <motion.div
          style={{ y: shouldReduceMotion ? 0 : pinY2 }}
          className="absolute top-[48vh] right-[3%] w-24 p-3 rounded-xl border border-white/[0.05] bg-white/[0.015] backdrop-blur-sm text-white/25"
        >
          <div className="text-[10px] font-mono-num tracking-wider text-white/30 mb-2">
            nodes · 02
          </div>
          <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" className="w-full h-auto">
            <circle cx="40" cy="40" r="28" strokeWidth="0.9" strokeDasharray="4 4" opacity="0.5" />
            <circle cx="40" cy="18" r="4" fill="currentColor" opacity="0.5" />
            <circle cx="20" cy="54" r="3.5" strokeWidth="1.2" opacity="0.65" />
            <circle cx="60" cy="54" r="3.5" strokeWidth="1.2" opacity="0.65" />
            <line x1="40" y1="22" x2="22" y2="51" strokeWidth="0.9" opacity="0.45" />
            <line x1="40" y1="22" x2="58" y2="51" strokeWidth="0.9" opacity="0.45" />
            <line x1="24" y1="54" x2="56" y2="54" strokeWidth="0.9" opacity="0.45" />
          </svg>
        </motion.div>

        {/* Code Stack Pin */}
        <motion.div
          style={{ y: shouldReduceMotion ? 0 : pinY3 }}
          className="absolute top-[74vh] left-[4%] w-24 p-3 rounded-xl border border-white/[0.05] bg-white/[0.015] backdrop-blur-sm text-white/25"
        >
          <div className="text-[10px] font-mono-num tracking-wider text-white/30 mb-2">
            syntax · 03
          </div>
          <svg viewBox="0 0 80 70" fill="none" stroke="currentColor" className="w-full h-auto">
            <path d="M 28 16 L 12 35 L 28 54" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
            <path d="M 52 16 L 68 35 L 52 54" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
            <line x1="44" y1="14" x2="36" y2="56" strokeWidth="1.2" opacity="0.45" />
          </svg>
        </motion.div>

        {/* Literature / Book Arc Pin */}
        <motion.div
          style={{ y: shouldReduceMotion ? 0 : pinY4 }}
          className="absolute top-[82vh] right-[4%] w-24 p-3 rounded-xl border border-white/[0.05] bg-white/[0.015] backdrop-blur-sm text-white/25"
        >
          <div className="text-[10px] font-mono-num tracking-wider text-white/30 mb-2">
            folio · 04
          </div>
          <svg viewBox="0 0 80 70" fill="none" stroke="currentColor" className="w-full h-auto">
            <path
              d="M 40 56 C 28 56 16 49 12 45 L 12 16 C 16 20 28 27 40 27 C 52 27 64 20 68 16 L 68 45 C 64 49 52 56 40 56 Z"
              strokeWidth="1.1"
              opacity="0.6"
            />
            <line x1="40" y1="27" x2="40" y2="56" strokeWidth="1.1" opacity="0.6" />
          </svg>
        </motion.div>
      </div>

      {/* Extremely subtle film grain overlay */}
      <div className="absolute inset-0 noise-overlay pointer-events-none" />
    </div>
  );
}
