export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  liveUrl: string;
  githubUrl?: string;
  accentTint: string;
  previewType: 'daymark' | 'naradx' | 'luma' | 'bugpilot' | 'doctor' | 'disha' | 'compressor';
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle?: string;
  iconName: 'code' | 'globe' | 'server' | 'git' | 'sparkles' | 'workflow' | 'pen';
  skills: string[];
}

export interface AchievementItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  contextLabel: string;
  iconName: 'trophy' | 'cpu' | 'graduation' | 'map' | 'users';
}

export interface InterestItem {
  id: string;
  index: string;
  title: string;
  description: string;
  accentColor: string;
  iconName: 'football' | 'cooking' | 'gaming' | 'literature' | 'philosophy' | 'comedy' | 'chess';
}

export interface SocialLinkItem {
  id: string;
  label: string;
  url: string;
  iconName: 'github' | 'linkedin' | 'instagram' | 'facebook' | 'x' | 'google';
}

export const PERSONAL_INFO = {
  brand: 'SAIKAT.',
  fullName: 'Saikat Mondal',
  introKicker: "HELLO, WORLD. / I'M",
  roleLine: 'Student Developer · AI Explorer',
  rotatingRoles: [
    'Developer',
    'Problem Solver',
    'AI Explorer',
    'Builder',
    'Technology Enthusiast',
  ],
  heroDescription:
    'I build practical digital products, explore intelligent technologies and turn ideas into working experiences. Interested in software engineering, AI-powered applications and automation.',
  location: 'Barasat, Kolkata, West Bengal, India',
  email: 'saikatmondal.work@gmail.com',
  portraitSrc: '/assets/aistudio/saikat_mondal_photo_d1d35137.png',
  resumeUrl: '/resume.pdf',
  resumeFileName: 'Saikat_Mondal_Resume.pdf',
  education: {
    degree: 'B.Tech, Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
    institution: 'Brainware University, Kolkata',
    status: 'First Year, currently pursuing',
  },
  aboutHeading: 'ABOUT ME.',
  aboutIdentity: 'Student Developer. Problem Solver. Creator. Technology Enthusiast.',
  aboutBio: [
    "I'm Saikat Mondal, a student developer exploring the intersection of software engineering, artificial intelligence and modern web development.",
    'I enjoy building real-world projects, experimenting with AI-powered tools and developing digital solutions that address practical problems.',
    'My approach combines curiosity, experimentation, continuous learning and practical implementation. Outside technology, I enjoy chess, football, sports, cooking and exploring different areas of knowledge.',
  ],
  aboutQuote: 'Build with curiosity. Think with clarity. Improve through consistency.',
  languages: ['English', 'Hindi', 'Bengali'],
};

export const HERO_STATS = [
  { value: 7, suffix: '', label: 'Featured Projects', isNumeric: true },
  { value: 3, suffix: '', label: 'Spoken Languages', isNumeric: true },
  { value: 2, suffix: '', label: 'Named Hackathon Events', isNumeric: true },
  { value: '∞', suffix: '', label: 'Infinite Curiosity', isNumeric: false },
];

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'software',
    title: 'Software Development',
    description:
      'Building practical software applications and understanding programming fundamentals.',
    iconName: 'terminal' as const,
  },
  {
    id: 'ai',
    title: 'AI & Technology',
    description:
      'Exploring AI-powered applications, intelligent tools and emerging technologies.',
    iconName: 'cpu' as const,
  },
  {
    id: 'automation',
    title: 'Automation',
    description:
      'Creating workflows and connecting applications through automation platforms.',
    iconName: 'workflow' as const,
  },
  {
    id: 'problem-solving',
    title: 'Problem Solving',
    description:
      'Breaking down practical problems and translating ideas into usable solutions.',
    iconName: 'compass' as const,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming & Markup',
    iconName: 'code',
    skills: ['Python', 'C', 'HTML'],
  },
  {
    id: 'web',
    title: 'Web Development',
    subtitle: 'Practical project experience',
    iconName: 'globe',
    skills: ['JavaScript', 'React', 'Vite', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend & Services',
    iconName: 'server',
    skills: ['Supabase', 'Node.js', 'Express'],
  },
  {
    id: 'vcs',
    title: 'Version Control',
    iconName: 'git',
    skills: ['Git', 'GitHub'],
  },
  {
    id: 'ai-tools',
    title: 'AI & Development Tools',
    iconName: 'sparkles',
    skills: ['Google AI Studio', 'Claude', 'Antigravity', 'Replit'],
  },
  {
    id: 'automation',
    title: 'Automation',
    iconName: 'workflow',
    skills: ['n8n', 'Zapier'],
  },
  {
    id: 'design',
    title: 'Design & Prototyping',
    iconName: 'pen',
    skills: ['Figma'],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'daymark',
    index: '01',
    title: 'DayMark',
    category: 'Full-Stack / Personal Productivity',
    description:
      'DayMark is a personal birthday companion designed to help you remember, celebrate, and stay close to the people who matter most. It features upcoming countdowns, an interactive birthday timeline and calendar, relationship groups, personal notes and gift ideas, quick search, and timezone-aware web push reminders powered by Supabase and Firebase Cloud Messaging.',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Supabase',
      'Express',
      'Firebase Cloud Messaging',
      'Motion',
    ],
    liveUrl: 'https://daymark-iota-six.vercel.app/app',
    githubUrl: 'https://github.com/saikatmondalwork-spec/DayMark',
    accentTint: 'rgba(130, 112, 229, 0.18)',
    previewType: 'daymark',
  },
  {
    id: 'naradx',
    index: '02',
    title: 'NaradX',
    category: 'AI / Civic Technology',
    description:
      'NaradX is an AI-powered civic intelligence platform designed to connect citizens with municipal authorities. It enables citizens to report civic problems such as potholes, garbage accumulation, waterlogging and streetlight issues through location-aware reporting and photographic evidence. The platform also provides municipal intelligence dashboards, interactive hotspot maps, civic analytics, anomaly detection and AI-assisted root-cause analysis.',
    technologies: [
      'React',
      'JavaScript',
      'Vite',
      'Tailwind CSS',
      'Supabase',
      'Leaflet',
      'Recharts',
      'Zustand',
      'AI integration',
    ],
    liveUrl: 'https://naradx.vercel.app/',
    githubUrl: 'https://github.com/saikatmondalwork-spec/NaradX',
    accentTint: 'rgba(0, 86, 255, 0.16)',
    previewType: 'naradx',
  },
  {
    id: 'luma',
    index: '03',
    title: 'Luma',
    category: 'Privacy-Focused Wellness Application',
    description:
      'Luma is a private, local-first menstrual cycle and wellness journal designed to help users organize cycle information, daily logs, symptoms, moods and personal insights. The application includes a cycle calendar, daily check-ins, a personal journal, insights, onboarding and a protected workspace.',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Motion',
      'Local-first application architecture',
    ],
    liveUrl: 'https://luma-nine-sage.vercel.app/',
    githubUrl: 'https://github.com/saikatmondalwork-spec/Luma',
    accentTint: 'rgba(79, 59, 235, 0.18)',
    previewType: 'luma',
  },
  {
    id: 'bugpilot',
    index: '04',
    title: 'BugPilot',
    category: 'AI / Developer Tools',
    description:
      'BugPilot AI is an AI-powered debugging assistant designed to simplify debugging for developers. Users can submit code, select a programming language and provide an error message or stack trace. The system generates a structured debugging report containing the root cause, a simple explanation, suggested fixes and corrected code. It supports Python, JavaScript and C++.',
    technologies: [
      'React',
      'JavaScript',
      'Node.js',
      'Express',
      'Gemini API',
      'Tailwind CSS',
      'Monaco Editor',
    ],
    liveUrl: 'https://bug-three-opal.vercel.app/',
    githubUrl: 'https://github.com/saikatmondalwork-spec/BugPilot',
    accentTint: 'rgba(14, 165, 233, 0.15)',
    previewType: 'bugpilot',
  },
  {
    id: 'doctors-website',
    index: '05',
    title: "Doctor's Website",
    category: 'Web Development / Healthcare Concept',
    description:
      'A modern responsive healthcare website concept featuring a professional physician landing page, doctor introduction, service information, specialization sections, testimonials and appointment/contact interfaces.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Responsive Web Design'],
    liveUrl: 'https://doctor-s-website-pi.vercel.app/',
    githubUrl: 'https://github.com/saikatmondalwork-spec/Doctor-s-Website',
    accentTint: 'rgba(16, 185, 129, 0.14)',
    previewType: 'doctor',
  },
  {
    id: 'disha-di-portfolio',
    index: '06',
    title: "Disha Di's Portfolio",
    category: 'Creative Web Development',
    description:
      'A custom web experience created as a portfolio-related project for an Indian classical music vocalist ("Where Music Becomes Emotion"), demonstrating creative interface development, editorial serif typography, dark atmospheric theming, and visual storytelling.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Creative UI'],
    liveUrl: 'https://disha-di-s-portfolio.vercel.app/',
    accentTint: 'rgba(198, 163, 106, 0.15)',
    previewType: 'disha',
  },
  {
    id: 'file-compressor',
    index: '07',
    title: 'File Compressor',
    category: 'Utility / Web Application',
    description:
      'A browser-based file compression tool that allows users to compress photographs and PDF documents towards a specified target output size in KB or MB.',
    technologies: ['React', 'TypeScript', 'Vite', 'PDF.js', 'pdf-lib'],
    liveUrl: 'https://file-compressor-sooty.vercel.app/',
    githubUrl: 'https://github.com/saikatmondalwork-spec/File_compressor-',
    accentTint: 'rgba(99, 102, 241, 0.16)',
    previewType: 'compressor',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'sih',
    index: '01',
    title: 'Smart India Hackathon',
    subtitle: 'CycloneX',
    description:
      'Worked on CycloneX, an AI/ML-based concept for identification, classification and prediction of tropical cyclone patterns using multi-source satellite imagery.',
    contextLabel: 'Hackathon Project Experience',
    iconName: 'cpu',
  },
  {
    id: 'ibm-skillbuild',
    index: '02',
    title: 'IBM x SkillBuild Hackathon',
    subtitle: 'IIT Kharagpur',
    description:
      'Participated in the IBM x SkillBuild Hackathon hosted at IIT Kharagpur, collaborating under time constraints and applying AI-assisted development workflows.',
    contextLabel: 'Hackathon Participation',
    iconName: 'trophy',
  },
  {
    id: 'hack2skill',
    index: '03',
    title: 'Hack2Skill: AI for Foundational Learning',
    subtitle: 'Eklavya AI',
    description:
      'Built Eklavya AI, an AI-powered practical support concept for foundational-learning teachers focused on providing continuous teaching assistance.',
    contextLabel: 'Innovation Project Experience',
    iconName: 'graduation',
  },
  {
    id: 'code-for-communities',
    index: '04',
    title: 'Code for Communities 2',
    subtitle: 'NaradX',
    description:
      'Developed NaradX, an AI-powered civic intelligence and public-issue reporting platform connecting citizens with municipal dashboards and hotspot maps.',
    contextLabel: 'Civic Tech Project',
    iconName: 'map',
  },
  {
    id: 'team-gigabyte',
    index: '05',
    title: 'Team Collaboration & Leadership',
    subtitle: 'Team GigaByte',
    description:
      'Collaborated in a two-member engineering team (Team GigaByte) and took the team-lead role, coordinating project planning, technical implementation and delivery.',
    contextLabel: 'Two-Member Team Lead',
    iconName: 'users',
  },
];

export const INTERESTS: InterestItem[] = [
  {
    id: 'football',
    index: '01',
    title: 'Football',
    description:
      'I enjoy football, following the game, understanding tactics and appreciating the discipline, teamwork and mentality behind competitive sports.',
    accentColor: '#0056FF',
    iconName: 'football',
  },
  {
    id: 'cooking',
    index: '02',
    title: 'Cooking',
    description:
      'I enjoy exploring food, experimenting with flavours and learning the creative process behind cooking.',
    accentColor: '#EA580C',
    iconName: 'cooking',
  },
  {
    id: 'gaming',
    index: '03',
    title: 'Gaming',
    description:
      'I enjoy gaming, interactive experiences and games that combine creativity, strategy and immersive environments.',
    accentColor: '#4F3BEB',
    iconName: 'gaming',
  },
  {
    id: 'literature',
    index: '04',
    title: 'Literature',
    description:
      'I enjoy reading and exploring different perspectives through books, stories and written ideas.',
    accentColor: '#0EA5E9',
    iconName: 'literature',
  },
  {
    id: 'philosophy',
    index: '05',
    title: 'Philosophy',
    description:
      'I am interested in philosophical ideas, critical thinking, human behaviour and questions about life and perspective.',
    accentColor: '#8B5CF6',
    iconName: 'philosophy',
  },
  {
    id: 'comedy',
    index: '06',
    title: 'Stand-up Comedy',
    description:
      'I appreciate observational humour, storytelling, comic timing and creative expression.',
    accentColor: '#EC4899',
    iconName: 'comedy',
  },
  {
    id: 'chess',
    index: '07',
    title: 'Chess',
    description:
      'I enjoy chess because it encourages strategic thinking, patience, planning and decision-making.',
    accentColor: '#10B981',
    iconName: 'chess',
  },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/saikatmondalwork-spec',
    iconName: 'github',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/saikat-mondal-1a713640a/',
    iconName: 'linkedin',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/saikatxcore/',
    iconName: 'instagram',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    url: 'https://www.facebook.com/profile.php?id=100049928273100',
    iconName: 'facebook',
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    url: 'https://x.com/saikatxcore',
    iconName: 'x',
  },
  {
    id: 'google-skills',
    label: 'Google Skills Profile',
    url: 'https://www.skills.google/public_profiles/471eef9c-623c-4ccb-bb00-96ae9b93e7ac',
    iconName: 'google',
  },
];

export const ACCENT_THEMES = [
  { id: 'blue', name: 'Electric Blue', primary: '#0056FF', deep: '#002B80', violet: '#4F3BEB' },
  { id: 'violet', name: 'Violet Glow', primary: '#4F3BEB', deep: '#2B1B99', violet: '#0056FF' },
  { id: 'cyan', name: 'Cobalt Cyan', primary: '#0EA5E9', deep: '#0369A1', violet: '#4F3BEB' },
  { id: 'emerald', name: 'Emerald', primary: '#10B981', deep: '#047857', violet: '#0056FF' },
  { id: 'amber', name: 'Warm Amber', primary: '#F59E0B', deep: '#B45309', violet: '#4F3BEB' },
];
