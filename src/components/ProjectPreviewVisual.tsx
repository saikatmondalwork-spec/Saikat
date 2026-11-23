import type { ProjectItem } from '../data/portfolioData';

export function ProjectPreviewVisual({ type }: { type: ProjectItem['previewType'] }) {
  switch (type) {
    case 'daymark':
      return (
        <div className="w-full h-full rounded-2xl bg-[#0D0B18] border border-white/[0.1] p-3.5 flex flex-col justify-between overflow-hidden select-none shadow-inner">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-sm bg-[#8270E5]" />
              <span className="text-[11px] font-heading font-bold tracking-wide text-[#F6F5F4]">
                DayMark · Birthday Companion
              </span>
            </div>
            <span className="text-[10px] font-mono-num text-[#A99BF2]">
              Push Reminders
            </span>
          </div>

          <div className="my-2.5 flex-1 rounded-xl bg-white/[0.025] border border-white/[0.06] p-3 flex flex-col justify-between gap-2">
            <div className="rounded-lg bg-gradient-to-r from-[#8270E5]/20 via-[#8270E5]/10 to-[#E15A4F]/15 border border-[#8270E5]/30 p-2.5 flex items-center justify-between">
              <div>
                <div className="text-[9px] font-mono-num uppercase tracking-wider text-[#C4B8FF]">
                  Next Celebration
                </div>
                <div className="text-xs font-heading font-semibold text-[#F6F5F4] mt-0.5">
                  Aarav · Turning 24
                </div>
              </div>
              <div className="px-2 py-1 rounded-md bg-[#E15A4F]/20 border border-[#E15A4F]/40 text-[10px] font-mono-num text-[#FCA5A5]">
                In 3 Days
              </div>
            </div>

            <div className="space-y-1.5">
              {[
                { initials: 'RM', name: 'Riya · Family', note: 'Gift idea saved', badge: '7d' },
                { initials: 'KS', name: 'Kabir · Close Friend', note: 'Calendar synced', badge: '14d' },
              ].map((entry) => (
                <div
                  key={entry.name}
                  className="flex items-center justify-between rounded-lg bg-white/[0.03] border border-white/[0.06] px-2.5 py-1.5"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-5 h-5 rounded-full bg-[#8270E5]/25 border border-[#8270E5]/45 flex items-center justify-center text-[9px] font-mono-num text-[#DDD6FE] shrink-0">
                      {entry.initials}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[10.5px] font-medium text-[#F6F5F4]/85 truncate">
                        {entry.name}
                      </div>
                      <div className="text-[9px] text-[#F6F5F4]/45 truncate">
                        {entry.note}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono-num text-[#A99BF2] shrink-0">
                    {entry.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {['Timeline', 'Gift Notes', 'FCM Push'].map((item) => (
              <div
                key={item}
                className="rounded-lg bg-white/[0.03] border border-white/[0.06] px-2 py-1.5 text-[10px] text-center text-[#F6F5F4]/65"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      );

    case 'naradx':
      return (
        <div className="w-full h-full rounded-2xl bg-[#070B14] border border-white/[0.1] p-3.5 flex flex-col justify-between overflow-hidden select-none shadow-inner">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-sm bg-[#0056FF]" />
              <span className="text-[11px] font-heading font-bold tracking-wide text-[#F6F5F4]">
                NaradX · Civic Intelligence
              </span>
            </div>
            <span className="text-[10px] font-mono-num text-[#F6F5F4]/45">
              Hotspot Map
            </span>
          </div>

          {/* Interactive-looking Map Grid Mockup */}
          <div className="relative flex-1 my-2.5 rounded-xl bg-[#0B1222] border border-white/[0.06] overflow-hidden p-3">
            <div
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
                backgroundSize: '22px 22px',
              }}
            />
            <svg viewBox="0 0 240 120" className="relative z-10 w-full h-full">
              <path
                d="M 15 80 Q 65 40 120 65 T 225 35"
                fill="none"
                stroke="#0056FF"
                strokeWidth="1.5"
                strokeDasharray="4 3"
                opacity="0.7"
              />
              <circle cx="58" cy="58" r="14" fill="#0056FF" fillOpacity="0.18" />
              <circle cx="58" cy="58" r="4" fill="#0056FF" />
              <circle cx="138" cy="64" r="18" fill="#4F3BEB" fillOpacity="0.22" />
              <circle cx="138" cy="64" r="4.5" fill="#4F3BEB" />
              <circle cx="195" cy="40" r="11" fill="#0EA5E9" fillOpacity="0.2" />
              <circle cx="195" cy="40" r="3.5" fill="#0EA5E9" />
            </svg>
            <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[#030305]/85 border border-white/[0.08] text-[10px] text-[#F6F5F4]/75">
              <span>Pothole · Waterlogging · Streetlight</span>
              <span className="font-mono-num text-[#60A5FA]">AI Root-Cause</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {['Geolocation', 'Analytics', 'Municipal'].map((item) => (
              <div
                key={item}
                className="rounded-lg bg-white/[0.03] border border-white/[0.06] px-2 py-1.5 text-[10px] text-center text-[#F6F5F4]/65"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      );

    case 'luma':
      return (
        <div className="w-full h-full rounded-2xl bg-[#0C0915] border border-white/[0.1] p-3.5 flex flex-col justify-between overflow-hidden select-none">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
            <span className="text-[11px] font-heading font-bold text-[#F6F5F4]">
              Luma · Cycle &amp; Wellness
            </span>
            <span className="text-[10px] font-mono-num text-[#A78BFA]">
              Local-First
            </span>
          </div>

          <div className="my-2.5 flex-1 rounded-xl bg-white/[0.025] border border-white/[0.06] p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[10px] text-[#F6F5F4]/60 mb-2">
              <span>Cycle Calendar</span>
              <span>Private Workspace</span>
            </div>
            <div className="grid grid-cols-7 gap-1.5">
              {Array.from({ length: 21 }).map((_, idx) => {
                const isHighlight = idx >= 4 && idx <= 8;
                const isMid = idx === 13 || idx === 14;
                return (
                  <div
                    key={idx}
                    className={`h-5 rounded-md flex items-center justify-center text-[9px] font-mono-num ${
                      isHighlight
                        ? 'bg-[#4F3BEB]/40 border border-[#4F3BEB]/70 text-white'
                        : isMid
                        ? 'bg-white/[0.09] text-white/90'
                        : 'bg-white/[0.025] text-white/40'
                    }`}
                  >
                    {idx + 1}
                  </div>
                );
              })}
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[10px] text-[#F6F5F4]/65 pt-2 border-t border-white/[0.06]">
              <span>Daily Check-in · Symptoms · Mood</span>
              <span className="text-[#C4B5FD]">Encrypted Local</span>
            </div>
          </div>
        </div>
      );

    case 'bugpilot':
      return (
        <div className="w-full h-full rounded-2xl bg-[#070A10] border border-white/[0.1] p-3.5 flex flex-col justify-between overflow-hidden select-none font-mono-num">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
            <span className="text-[11px] font-bold text-[#F6F5F4]">
              BugPilot AI · Debugger
            </span>
            <span className="text-[10px] text-[#38BDF8]">
              Py · JS · C++
            </span>
          </div>

          <div className="my-2.5 flex-1 rounded-xl bg-[#04060A] border border-white/[0.06] p-2.5 text-[10px] leading-relaxed flex flex-col justify-between">
            <div className="space-y-1 text-[#F6F5F4]/65">
              <div className="text-rose-400/90">
                - return items[items.length]
              </div>
              <div className="text-emerald-400/90">
                + return items[items.length - 1]
              </div>
            </div>
            <div className="mt-2 p-2 rounded-lg bg-[#0056FF]/10 border border-[#0056FF]/25 text-[#F6F5F4]/80">
              <div className="text-[9px] uppercase tracking-wider text-[#60A5FA] mb-0.5">
                Root Cause Report
              </div>
              <div className="font-body text-[10.5px] text-[#F6F5F4]/70">
                Off-by-one array index read resolved with bounds check.
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] text-[#F6F5F4]/50">
            <span>Monaco Editor</span>
            <span>Gemini API · Express</span>
          </div>
        </div>
      );

    case 'doctor':
      return (
        <div className="w-full h-full rounded-2xl bg-[#071110] border border-white/[0.1] p-3.5 flex flex-col justify-between overflow-hidden select-none">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
            <span className="text-[11px] font-heading font-bold text-[#F6F5F4]">
              Healthcare Concept UI
            </span>
            <span className="text-[10px] font-mono-num text-emerald-400">
              Responsive
            </span>
          </div>

          <div className="my-2.5 flex-1 rounded-xl bg-white/[0.025] border border-white/[0.06] p-3 flex flex-col justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-wider text-emerald-400/85 mb-1">
                Physician Landing Concept
              </div>
              <div className="text-xs font-heading font-semibold text-[#F6F5F4]">
                Specializations · Clinic Info · Appointments
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 my-2">
              <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-2 text-[10px] text-[#F6F5F4]/70">
                Doctor Intro &amp; Services
              </div>
              <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-2 text-[10px] text-[#F6F5F4]/70">
                Booking &amp; Contact Form
              </div>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/[0.05] overflow-hidden">
              <div className="h-full w-2/3 bg-emerald-500/60 rounded-full" />
            </div>
          </div>
        </div>
      );

    case 'disha':
      return (
        <div className="w-full h-full rounded-2xl bg-[#0D0A09] border border-white/[0.1] p-3.5 flex flex-col justify-between overflow-hidden select-none">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
            <span className="text-[11px] font-heading font-bold text-[#F5EEE4]">
              Disha Di&apos;s Portfolio
            </span>
            <span className="text-[10px] font-mono-num text-[#C6A36A]">
              Creative Web
            </span>
          </div>

          <div className="my-2.5 flex-1 rounded-xl bg-gradient-to-br from-[#1B1410] to-[#0B0909] border border-[#C6A36A]/25 p-3.5 flex flex-col justify-between">
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#C6A36A]/80">
              Classical Music Portfolio
            </div>
            <div>
              <div className="font-heading text-base font-semibold text-[#F5EEE4] leading-snug">
                Where Music Becomes Emotion
              </div>
              <div className="mt-1 text-[11px] text-[#F5EEE4]/65">
                Editorial typography &amp; expressive dark stage presentation.
              </div>
            </div>
            <div className="flex items-center gap-2 pt-2 border-t border-white/[0.06]">
              <span className="h-1 w-8 rounded-full bg-[#C6A36A]" />
              <span className="h-1 w-4 rounded-full bg-white/20" />
            </div>
          </div>
        </div>
      );

    case 'compressor':
      return (
        <div className="w-full h-full rounded-2xl bg-[#080914] border border-white/[0.1] p-3.5 flex flex-col justify-between overflow-hidden select-none">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
            <span className="text-[11px] font-heading font-bold text-[#F6F5F4]">
              File Compressor
            </span>
            <span className="text-[10px] font-mono-num text-indigo-400">
              Client-Side
            </span>
          </div>

          <div className="my-2.5 flex-1 rounded-xl bg-white/[0.025] border border-white/[0.06] p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] font-mono-num">
              <span className="text-[#F6F5F4]/60">photo_raw.jpg</span>
              <span className="text-indigo-400">Target: KB / MB</span>
            </div>
            <div className="space-y-1.5 my-2">
              <div className="flex justify-between text-[10px] text-[#F6F5F4]/55">
                <span>Images &amp; PDF Documents</span>
                <span>Browser-based</span>
              </div>
              <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#0056FF] to-[#4F3BEB]" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono-num">
              <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] px-2.5 py-1.5 text-[#F6F5F4]/70">
                PDF.js · pdf-lib
              </div>
              <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] px-2.5 py-1.5 text-[#F6F5F4]/70">
                Zero Server Upload
              </div>
            </div>
          </div>
        </div>
      );
  }
}
