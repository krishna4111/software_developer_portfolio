import { STATS } from './stats';

export interface EngineeringPractice {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly iconName:
    'shield-check' | 'database' | 'gauge' | 'workflow' | 'terminal' | 'check-circle';
}

export const ENGINEERING_PRACTICES: readonly EngineeringPractice[] = [
  {
    id: 'idempotent-payments',
    title: 'Idempotent payment handling',
    summary:
      'Signature verification and idempotency keys on payment webhooks so retried Razorpay events never double-credit a workspace wallet.',
    iconName: 'shield-check',
  },
  {
    id: 'multi-tenant-isolation',
    title: 'Multi-tenant data isolation',
    summary:
      'Hybrid tenant resolution supporting shared-DB org isolation and dedicated databases for larger clients with per-tenant JWT and RBAC.',
    iconName: 'database',
  },
  {
    id: 'measurable-performance',
    title: 'Performance with measurable results',
    summary: `Reduced a critical dashboard API from ${STATS.dashboardApiBefore} to ${STATS.dashboardApiAfter} using precomputed tables, composite indexes, and Redis caching.`,
    iconName: 'gauge',
  },
  {
    id: 'background-jobs-failover',
    title: 'Background jobs and failover',
    summary: `BullMQ notification pipelines with ${STATS.reminderIntervalMinutes}-minute reminders and ${STATS.failoverCronWorkers} dedicated failover cron workers to avoid PM2 cluster duplicates.`,
    iconName: 'workflow',
  },
  {
    id: 'reproducible-deployments',
    title: 'Reproducible one-command deploys',
    summary:
      'Replaced manual ZIP uploads with Git-based shell scripts that install dependencies, run Prisma migrations, and reload PM2 cleanly.',
    iconName: 'terminal',
  },
  {
    id: 'end-to-end-zod',
    title: 'Validation with Zod on both ends',
    summary:
      'Shared schema validation across React clients and Node.js APIs alongside Husky commit hooks to catch malformed payloads early.',
    iconName: 'check-circle',
  },
] as const;
