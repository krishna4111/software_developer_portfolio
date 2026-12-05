import { STATS } from './stats';

export interface SocialLink {
  readonly id: 'github' | 'linkedin' | 'leetcode' | 'email';
  readonly label: string;
  readonly href: string;
  readonly handle: string;
}

export interface QuickFact {
  readonly label: string;
  readonly value: string;
}

export const PROFILE = {
  name: 'Krishnamoorthy K',
  shortName: 'Krishnamoorthy',
  initials: 'KK',
  headline: 'Full Stack Developer | Node.js, React, TypeScript',
  roles: [
    'Full Stack Developer',
    'Software Developer',
    'Backend Developer',
    'Backend-Focused Full Stack Developer',
  ] as readonly string[],
  roleRotationIntervalMs: 2800,
  coreStackLine: 'Node.js · Express · NestJS · Redis · TypeScript · React · Next.js · Redux',
  location: 'Chennai, Tamil Nadu, India',
  email: 'krishnak4111@gmail.com',
  resumeUrl: '../../public/krishnamoorthy_fullstack.pdf',
  heroPositioning:
    'Backend-focused full stack engineer building multi-tenant APIs, background job pipelines, and idempotent payment systems in production.',
  aboutTitle: 'From Civil Engineering to owning production Node.js backends',
  aboutParagraphs: [
    `I have ${STATS.experienceDurationText} of professional experience, strongest on backend and production systems with Node.js, Express, NestJS, MySQL, MongoDB, PostgreSQL, Redis, BullMQ, RabbitMQ, and Prisma. As the first and only Node.js developer at my current company, I taught myself from official documentation and grew into owning backend architecture, zero-downtime deployments, and mentoring the frontend team.`,
    `I hold a B.E. in Civil Engineering (Loyola Institute of Technology, Anna University, ${STATS.degreePeriod}, CGPA ${STATS.degreeCgpa}) and transitioned into software development. That engineering foundation taught me how to reason about constraints, failure modes, and structural reliability — the same mindset I apply today when designing database schemas, multi-tenant isolation, and resilient production features from schema to deployment.`,
  ],
  quickFacts: [
    { label: 'Location', value: 'Chennai, Tamil Nadu, India' },
    { label: 'Experience', value: `${STATS.experienceYears} years in production` },
    {
      label: 'Current Focus',
      value: 'Backend architecture, multi-tenancy & reliable async systems',
    },
    {
      label: 'Availability',
      value: 'Open to backend & full stack engineering roles',
    },
  ] satisfies readonly QuickFact[],
  education: {
    degree: 'B.E. in Civil Engineering',
    institution: 'Loyola Institute of Technology, Anna University',
    period: STATS.degreePeriod,
    cgpa: STATS.degreeCgpa,
  },
  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/krishna4111',
      handle: 'github.com/krishna4111',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/krishna-k-168563327/',
      handle: 'linkedin.com/in/krishna-k-168563327',
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      href: 'https://leetcode.com/u/Krishnamoorthy4111/',
      handle: 'leetcode.com/u/Krishnamoorthy4111',
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:krishnak4111@gmail.com',
      handle: 'krishnak4111@gmail.com',
    },
  ] satisfies readonly SocialLink[],
  contact: {
    heading: "Let's build reliable software together",
    description:
      'Looking for a backend-focused full stack developer who can own features from database schema to VPS deployment? Reach out directly by email or connect on GitHub and LinkedIn.',
    ctaLabel: 'Email krishnak4111@gmail.com',
  },
  footer: {
    copyrightHolder: 'Krishnamoorthy K',
    note: 'Built with Vite, React, TypeScript & Tailwind CSS.',
  },
} as const;

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'practices', label: 'Practices' },
  { id: 'contact', label: 'Contact' },
] as const;
