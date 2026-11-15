import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  Mail,
  MapPin,
  Send,
  Check,
  Copy,
  AlertCircle,
  Github,
  Linkedin,
  Instagram,
  Facebook,
  Award,
} from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS, type SocialLinkItem } from '../data/portfolioData';

export function SocialIcon({ name }: { name: SocialLinkItem['iconName'] }) {
  switch (name) {
    case 'github':
      return <Github className="w-4 h-4" />;
    case 'linkedin':
      return <Linkedin className="w-4 h-4" />;
    case 'instagram':
      return <Instagram className="w-4 h-4" />;
    case 'facebook':
      return <Facebook className="w-4 h-4" />;
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'google':
      return <Award className="w-4 h-4" />;
  }
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'error' | 'mailto';
    text: string;
  } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleCopyDraft = async () => {
    const draft = `To: ${PERSONAL_INFO.email}\nFrom: ${name} (${email})\n\n${message}`;
    try {
      await navigator.clipboard.writeText(draft);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setFeedback({ type: 'error', text: 'Please enter your name (at least 2 characters).' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFeedback({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    if (trimmedMessage.length < 10) {
      setFeedback({
        type: 'error',
        text: 'Please enter a message of at least 10 characters.',
      });
      return;
    }

    setSubmitting(true);

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`
    );
    const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      window.location.href = mailtoHref;
      setSubmitting(false);
      setFeedback({
        type: 'mailto',
        text: `Opening your default email app addressed to ${PERSONAL_INFO.email}. If your browser blocks mail links, you can copy your message below.`,
      });
    }, 350);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <span
            className="text-xs font-mono-num uppercase tracking-[0.2em] block mb-2"
            style={{ color: 'var(--accent-primary)' }}
          >
            Let&apos;s Connect
          </span>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F6F5F4]">
            Get In Touch
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Info & Social Links */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <h3 className="font-heading text-2xl font-bold text-[#F6F5F4]">
                Let&apos;s start a conversation.
              </h3>
              <p className="mt-3 text-[15px] text-[#F6F5F4]/70 leading-relaxed">
                I&apos;m always interested in learning, building meaningful projects, exploring new technologies and connecting with people who enjoy creating useful things.
              </p>
              <p className="mt-3 text-[15px] text-[#F6F5F4]/70 leading-relaxed">
                Whether it&apos;s a software idea, an AI project, a collaborative opportunity or simply an interesting conversation, feel free to reach out.
              </p>
            </div>

            <div className="space-y-3.5">
              {/* Email Card */}
              <div className="glass-surface rounded-2xl p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono-num uppercase tracking-wider text-[#F6F5F4]/45">
                      Email
                    </div>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-sm font-medium text-[#F6F5F4] hover:underline truncate block"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.09] text-xs font-medium text-[#F6F5F4]/80 inline-flex items-center gap-1.5 shrink-0 transition-colors"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Location Card */}
              <div className="glass-surface rounded-2xl p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                </div>
                <div>
                  <div className="text-[11px] font-mono-num uppercase tracking-wider text-[#F6F5F4]/45">
                    Location
                  </div>
                  <div className="text-sm font-medium text-[#F6F5F4]">
                    {PERSONAL_INFO.location}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-2">
              <div className="text-xs font-mono-num uppercase tracking-wider text-[#F6F5F4]/50 mb-3">
                Connect Elsewhere
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="w-11 h-11 rounded-full bg-white/[0.03] border border-white/[0.08] text-[#F6F5F4]/75 hover:text-white hover:border-[var(--accent-primary)] hover:bg-[var(--accent-soft)] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <SocialIcon name={social.iconName} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Contact Form with Honest Mailto Fallback */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-surface rounded-3xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#F6F5F4]/75 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Sharma"
                    autoComplete="name"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.1] text-sm text-[#F6F5F4] placeholder:text-[#F6F5F4]/30 focus:border-[var(--accent-primary)] focus:bg-white/[0.05] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#F6F5F4]/75 mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.1] text-sm text-[#F6F5F4] placeholder:text-[#F6F5F4]/30 focus:border-[var(--accent-primary)] focus:bg-white/[0.05] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#F6F5F4]/75 mb-2"
                >
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your idea, project, or question..."
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.1] text-sm text-[#F6F5F4] placeholder:text-[#F6F5F4]/30 focus:border-[var(--accent-primary)] focus:bg-white/[0.05] focus:outline-none transition-colors resize-y min-h-[130px]"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`rounded-xl p-4 text-xs sm:text-[13px] flex flex-col sm:flex-row sm:items-center justify-between gap-3 border ${
                    feedback.type === 'error'
                      ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                      : 'bg-[#0056FF]/10 border-[#0056FF]/35 text-[#F6F5F4]/90'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {feedback.type === 'error' ? (
                      <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    ) : (
                      <Mail className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
                    )}
                    <span>{feedback.text}</span>
                  </div>

                  {feedback.type === 'mailto' && (
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="px-3 py-1.5 rounded-lg bg-white/[0.08] hover:bg-white/[0.14] text-xs font-medium text-white shrink-0 inline-flex items-center gap-1.5 transition-colors"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Draft Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <p className="text-xs text-[#F6F5F4]/45">
                  Submits directly via your email client to {PERSONAL_INFO.email}
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60 disabled:pointer-events-none whitespace-nowrap shrink-0 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    boxShadow: '0 12px 30px var(--accent-glow)',
                  }}
                >
                  <span>{submitting ? 'Preparing Email...' : 'Send Message'}</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
