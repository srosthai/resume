export interface Profile {
  name: string;
  displayName: string;
  role: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  projectsUrl: string;
  site: string;
  summary: string;
  now: string;
  nowUrl: string;
}

export interface Job {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  points: string[];
  url?: string;
}

export interface Skill {
  name: string;
  url: string;
  icon: string;
}

export interface SkillGroup {
  label: string;
  items: Skill[];
}

export interface Project {
  title: string;
  type: string;
  year: string;
  description: string;
  stack: string[];
  cover: string;
  coverAlt: string;
  coverWidth?: number;
  coverHeight?: number;
  fit: 'cover' | 'contain';
  links: { label: string; href: string }[];
}

export const profile: Profile = {
  name: 'Sros Thai',
  displayName: 'SROS THAI',
  role: 'Full Stack Developer',
  location: 'Siem Reap, Cambodia',
  email: 'srosthai00@gmail.com',
  github: 'https://github.com/srosthai',
  linkedin: 'https://www.linkedin.com/in/sros-thai-b491b42ab/',
  projectsUrl: 'https://srosthai.me',
  site: 'https://resume.srosthai.me',
  summary:
    'Developer, driven by innovation and dedicated to creating cutting-edge solutions that make a real impact.',
  now: 'Full Stack Developer at Vehabooking.',
  nowUrl: 'https://vehabooking.com/'
};

export const approach = [
  'I like the whole stack. The schema, the API contract, and the last ten pixels of the interface all decide whether a product feels solid.',
  'Most of my work is Laravel on the backend and Vue, React, or Astro on the front. I care about software that is simple to use and honest about what it does.'
];

export const jobs: Job[] = [
  {
    company: 'Vehabooking',
    role: 'Full Stack Developer',
    period: 'Jul 2025 — Present',
    location: 'Cambodia',
    summary: 'Build the product behind a Cambodia travel booking platform.',
    points: [
      'Build and maintain full-stack features for a travel booking platform.',
      'Work across the booking flow for tours, transport, events, and tickets.',
      'Collaborate with the product team to ship and maintain production features.'
    ],
    url: 'https://vehabooking.com/'
  },
  {
    company: 'eOcambo Technology',
    role: 'Backend Laravel Developer',
    period: 'Jul 2023 — 2025',
    location: 'Siem Reap, Cambodia',
    summary: 'Build and maintain the systems behind real day-to-day operations.',
    url: 'https://eocambo.com/',
    points: [
      'Build and maintain Laravel applications for driving management, POS, and room rental systems.',
      'Design REST APIs and model relational data in MySQL, with authentication and role-based access.',
      'Work with frontend developers to ship complete features and keep integrations reliable.'
    ]
  },
  {
    company: 'eOcambo Technology',
    role: 'IT Support',
    period: 'Oct 2022 — May 2023',
    location: 'Siem Reap, Cambodia',
    summary: 'Kept hardware, software, and the people using them running.',
    url: 'https://eocambo.com/',
    points: [
      'Diagnosed and resolved hardware, software, printer, and network issues.',
      'Installed and configured operating systems and software for staff.',
      'Wrote user manuals and FAQs, and supported users remotely with TeamViewer and AnyDesk.'
    ]
  }
];

const skill = (name: string, url: string, icon: string): Skill => ({ name, url, icon });

export const skillGroups: SkillGroup[] = [
  {
    label: 'Backend',
    items: [
      skill('PHP', 'https://www.php.net/', '/icons/php.svg'),
      skill('Laravel', 'https://laravel.com/', '/icons/laravel.svg'),
      skill('Blade', 'https://laravel.com/docs/blade', '/icons/laravel.svg'),
      skill('REST APIs', 'https://developer.mozilla.org/en-US/docs/Glossary/REST', '/icons/rest.svg'),
      skill('GraphQL', 'https://graphql.org/', '/icons/graphql.svg'),
      skill('MySQL', 'https://www.mysql.com/', '/icons/mysql.svg'),
      skill('Eloquent', 'https://laravel.com/docs/eloquent', '/icons/laravel.svg'),
      skill('Sanctum', 'https://laravel.com/docs/sanctum', '/icons/laravel.svg'),
      skill('Passport', 'https://laravel.com/docs/passport', '/icons/laravel.svg'),
      skill('Role-based access', 'https://en.wikipedia.org/wiki/Role-based_access_control', '/icons/rbac.svg')
    ]
  },
  {
    label: 'Frontend',
    items: [
      skill('JavaScript', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', '/icons/javascript.svg'),
      skill('Vue.js', 'https://vuejs.org/', '/icons/vuedotjs.svg'),
      skill('Nuxt', 'https://nuxt.com/', '/icons/nuxt.svg'),
      skill('Vant UI', 'https://vant-ui.github.io/vant/', '/icons/vant.svg'),
      skill('React', 'https://react.dev/', '/icons/react.svg'),
      skill('Next.js', 'https://nextjs.org/', '/icons/nextdotjs.svg'),
      skill('Astro', 'https://astro.build/', '/icons/astro.svg'),
      skill('Nitro', 'https://nitro.build/', '/icons/nitro.svg'),
      skill('Tailwind CSS', 'https://tailwindcss.com/', '/icons/tailwindcss.svg'),
      skill('HTML', 'https://developer.mozilla.org/en-US/docs/Web/HTML', '/icons/html5.svg'),
      skill('CSS', 'https://developer.mozilla.org/en-US/docs/Web/CSS', '/icons/css.svg')
    ]
  },
  {
    label: 'Tools',
    items: [
      skill('Git', 'https://git-scm.com/', '/icons/git.svg'),
      skill('Postman', 'https://www.postman.com/', '/icons/postman.svg'),
      skill('Linux', 'https://www.linux.org/', '/icons/linux.svg'),
      skill('SSH', 'https://www.openssh.com/', '/icons/ssh.svg'),
      skill('Vite', 'https://vite.dev/', '/icons/vite.svg')
    ]
  },
  {
    label: 'AI tools',
    items: [
      skill('Codex', 'https://openai.com/codex/', '/icons/codex.svg'),
      skill('Claude', 'https://claude.ai/', '/icons/claude.svg'),
      skill('OpenCode', 'https://opencode.ai/', '/icons/opencode.svg'),
      skill('Antigravity', 'https://antigravity.google/', '/icons/antigravity.svg')
    ]
  },
  {
    label: 'Deploy',
    items: [
      skill('cPanel', 'https://cpanel.net/', '/icons/cpanel.svg'),
      skill('DigitalOcean', 'https://www.digitalocean.com/', '/icons/digitalocean.svg'),
      skill('Netlify', 'https://www.netlify.com/', '/icons/netlify.svg'),
      skill('Vercel', 'https://vercel.com/', '/icons/vercel.svg')
    ]
  },
  {
    label: 'Languages',
    items: [
      skill('Khmer (Native)', 'https://en.wikipedia.org/wiki/Khmer_language', '/icons/globe.svg'),
      skill('English (Intermediate)', 'https://en.wikipedia.org/wiki/English_language', '/icons/globe.svg')
    ]
  }
];
export const projects: Project[] = [
  {
    title: 'ServerDesk',
    type: 'Desktop app',
    year: '2026',
    description:
      'A local-first desktop app for managing Linux VPS servers over SSH. Inventory, monitoring, terminals, services, and files in one workspace — with no hosted account or server agent.',
    stack: ['Tauri 2', 'Rust', 'React 19', 'TypeScript', 'SQLite', 'SSH/SFTP'],
    cover: '/projects/server-desk.webp',
    coverAlt: 'ServerDesk logo',
    coverWidth: 1200,
    coverHeight: 800,
    fit: 'cover',
    links: [
      { label: 'View', href: 'https://serdesk.srosthai.me/' },
      { label: 'GitHub', href: 'https://github.com/srosthai/ServerDesk' }
    ]
  },
  {
    title: 'Bandith Card Store',
    type: 'Full stack',
    year: '2026',
    description:
      'A Khmer digital invitation store. Choose a template, personalise it, and share one link with unlimited guests for weddings, engagements, housewarmings, and birthdays.',
    stack: ['Laravel', 'Vue.js', 'MySQL'],
    cover: '/projects/bandith-logo.webp',
    coverAlt: 'Bandith Card Store logo',
    coverWidth: 1200,
    coverHeight: 630,
    fit: 'contain',
    links: [{ label: 'View', href: 'https://bandithcardstore.com/' }]
  },
  {
    title: 'TosDer',
    type: 'Full stack',
    year: '2026',
    description:
      'A community-built Cambodia travel platform. Explore real routes, make them your own, and share the trips you know.',
    stack: ['Next.js', 'React'],
    cover: '/projects/tosder.webp',
    coverAlt: 'TosDer Cambodia travel platform homepage',
    coverWidth: 1280,
    coverHeight: 640,
    fit: 'cover',
    links: [{ label: 'View', href: 'https://tosder.srosthai.me/' }]
  }
];

export interface Education {
  school: string;
  degree: string;
  period: string;
  detail?: string;
  location: string;
  mark: string;
  logo?: string;
  url?: string;
}

export const education: Education[] = [
  {
    school: 'Build Bright University',
    degree: 'BSc Computer Science',
    period: '2022 — 2025',
    location: 'Siem Reap, Cambodia',
    mark: 'BBU',
    logo: '/logo-bbu.webp',
    url: 'https://web.bbu.edu.kh/siem-reap-campus-52'
  },
  {
    school: 'Kouk Doung High School',
    degree: 'High School Diploma',
    period: '2018 — 2021',
    location: 'Siem Reap, Cambodia',
    mark: 'KD'
  }
];

export interface EventItem {
  title: string;
  type: string;
  role: string;
  organizers?: { name: string; url: string; logo?: string }[];
  coOrganizers?: { name: string; url: string; logo?: string }[];
  sponsor?: { name: string; url: string; logo?: string };
  result?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  gallery?: { src: string; alt: string }[];
}

export const events: EventItem[] = [
  {
    title: 'Turing Hackathon Cycle 9',
    type: 'Hackathon',
    role: 'Participant',
    result: '2nd Place',
    organizers: [
      { name: 'Techo Startup Center', url: 'https://tsc.gov.kh/', logo: '/events/organizers/tsc.png' },
      { name: 'Ministry of Economy and Finance', url: 'https://mef.gov.kh/', logo: '/events/organizers/mef.svg' }
    ],
    sponsor: { name: 'Wing Bank', url: 'https://www.wingbank.com.kh/en', logo: '/events/organizers/wing-bank.svg' },
    gallery: [
      { src: '/events/turing-cycle9/01.webp', alt: 'Turing Hackathon Cycle 9 team at the venue' },
      { src: '/events/turing-cycle9/02.webp', alt: 'Team working on laptops during Turing Hackathon Cycle 9' },
      { src: '/events/turing-cycle9/03.webp', alt: 'Team holding RentMee phones at the hackathon' },
      { src: '/events/turing-cycle9/04.webp', alt: 'Team holding the award cheque in the auditorium' },
      { src: '/events/turing-cycle9/05.webp', alt: 'Team receiving the award on stage' },
      { src: '/events/turing-cycle9/06.webp', alt: 'Team holding the trophy and award cheque' },
      { src: '/events/turing-cycle9/07.webp', alt: 'Close view of the trophy and award cheque' },
      { src: '/events/turing-cycle9/08.webp', alt: 'Team member holding the trophy' },
      { src: '/events/turing-cycle9/09.webp', alt: 'Team presenting on stage at Turing Hackathon Cycle 9' },
      { src: '/events/turing-cycle9/10.webp', alt: 'Turing Hackathon Cycle 9 team group portrait' },
      { src: '/events/turing-cycle9/11.webp', alt: 'Team working together at a table' },
      { src: '/events/turing-cycle9/12.webp', alt: 'Team group with the trophy and award cheque' }
    ]
  },
  {
    title: 'Khmer Coders Gathering V2',
    type: 'AI Challenge',
    role: 'Participant',
    result: '3rd Place',
    description: '60 Minute AI Digital Product Challenge. Built a website in 60 minutes.',
    organizers: [
      { name: 'Khmer Coders', url: 'https://khmercoder.com/', logo: '/events/organizers/khmer-coders.svg' }
    ],
    coOrganizers: [
      { name: 'Jobify', url: 'https://jobify.works/km', logo: '/events/organizers/jobify.svg' },
      { name: 'Wedatau', url: 'https://wedatau.org/', logo: '/events/organizers/wedatau.png' },
      { name: 'MyLekha', url: 'https://mylekha.net/km/%E1%9E%91%E1%9F%86%E1%9E%96%E1%9F%90%E1%9E%9A%E1%9E%8A%E1%9E%BE%E1%9E%98/', logo: '/events/organizers/mylekha.webp' }
    ],
    gallery: [
      { src: '/events/khmer-coder-v2/01.webp', alt: 'TosDer team table sign at Khmer Coders Gathering V2' },
      { src: '/events/khmer-coder-v2/02.webp', alt: 'TosDer project on a laptop during the 60-minute challenge' },
      { src: '/events/khmer-coder-v2/03.webp', alt: 'Third-place award cheque and TosDer laptop' },
      { src: '/events/khmer-coder-v2/04.webp', alt: 'Team holding the third-place award cheque' },
      { src: '/events/khmer-coder-v2/05.webp', alt: 'Team working during the Khmer Coders challenge' },
      { src: '/events/khmer-coder-v2/06.webp', alt: 'Team smiling at their laptop during the challenge' },
      { src: '/events/khmer-coder-v2/07.webp', alt: 'Team collaborating at a laptop' },
      { src: '/events/khmer-coder-v2/08.webp', alt: 'Team receiving the third-place award on stage' }
    ]
  }
];
