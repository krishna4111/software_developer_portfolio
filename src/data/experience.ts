import { STATS } from './stats';

export interface ExperienceItem {
  readonly id: string;
  readonly company: string;
  readonly role: string;
  readonly type: 'Full-time' | 'Internship';
  readonly period: string;
  readonly location?: string;
  readonly current?: boolean;
  readonly bullets: readonly string[];
  readonly certificateUrl?: string;
  readonly certificateLabel?: string;
}

export const EXPERIENCE_ITEMS: readonly ExperienceItem[] = [
  {
    id: 'blue-fire-xperts',
    company: 'Blue Fire Xperts Infotech',
    role: 'MERN Stack Developer (Backend Focused)',
    type: 'Full-time',
    period: 'Dec 2024 – Present',
    location: 'Chennai',
    current: true,
    bullets: [
      `Led the backend migration of a hospital accreditation platform from Laravel/Svelte to React/Node.js, writing most of the backend for a platform serving about ${STATS.platformUsers} users.`,
      `Cut a critical dashboard API from ${STATS.dashboardApiBefore} to ${STATS.dashboardApiAfter} using precomputed tables, composite indexes, query optimization, and Redis caching.`,
      'Designed a hybrid multi-tenant architecture (shared database with organization isolation, dedicated databases for larger clients) with JWT authentication and RBAC across tenant databases.',
      `Built a notification microservice with BullMQ and cron: ${STATS.reminderIntervalMinutes}-minute task reminders and automatic escalation of overdue tasks to senior officials. Fixed duplicate cron execution in PM2 cluster mode by running crons as a separate process with ${STATS.failoverCronWorkers} failover instances.`,
      'Built a prepaid wallet system with per-workspace payment calculation for a WhatsApp CRM, with Razorpay top-ups and idempotent payment and webhook handling so retries never double-credit a wallet.',
      'Replaced manual ZIP-based deployments with a one-command, Git-based deploy script (install dependencies, run Prisma migrations, restart PM2). Added structured logging with Slack production alerts.',
      'Defined the frontend folder structure, mentored the frontend team, reviewed PRs, and enforced Husky commit and PR conventions and Zod validation on both frontend and backend.',
    ],
  },
  {
    id: 'klenty',
    company: 'Klenty',
    role: 'Backend Intern',
    type: 'Internship',
    period: '22 Apr 2024 – 08 Jul 2024',
    bullets: [
      'Integrated HubSpot and Zoho CRM APIs for reliable customer data synchronization.',
      'Optimized MongoDB queries with targeted indexing to improve read latency.',
    ],
    // Replace with your verified Klenty internship certificate URL
    certificateUrl: 'https://example.com/certificates/klenty-backend-internship',
    certificateLabel: 'View Certificate',
  },
  {
    id: 'cybermind',
    company: 'Cybermind',
    role: 'Backend Intern',
    type: 'Internship',
    period: '05 Oct 2023 – 30 Dec 2023',
    bullets: [
      'Built a backend project from scratch, designing and implementing the complete server architecture in NestJS and MongoDB.',
    ],
    // Replace with your verified Cybermind internship certificate URL
    certificateUrl: 'https://example.com/certificates/cybermind-backend-internship',
    certificateLabel: 'View Certificate',
  },
] as const;
