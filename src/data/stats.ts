/**
 * Single source of truth for all headline metrics and proof numbers.
 * Update any figure here and it propagates to Hero, About, Experience,
 * Projects, and Engineering Practices automatically.
 */
export const STATS = {
  experienceYears: '2+',
  experienceDurationText: 'about 2 years',
  dashboardApiBefore: '40-60s',
  dashboardApiAfter: '300-400ms',
  platformUsers: '40,000-50,000',
  reminderIntervalMinutes: 5,
  failoverCronWorkers: 2,
  degreePeriod: '2018-2022',
  degreeCgpa: '8.5/10',
} as const;

export interface ProofStat {
  readonly id: string;
  readonly metric: string;
  readonly label: string;
  readonly fullText: string;
}

export const HERO_PROOF_STATS: readonly ProofStat[] = [
  {
    id: 'experience',
    metric: `${STATS.experienceYears} yrs`,
    label: 'production experience',
    fullText: `${STATS.experienceYears} yrs production experience`,
  },
  {
    id: 'api-latency',
    metric: `${STATS.dashboardApiBefore} → ${STATS.dashboardApiAfter}`,
    label: 'dashboard API',
    fullText: `${STATS.dashboardApiBefore} to ${STATS.dashboardApiAfter} dashboard API`,
  },
  {
    id: 'platform-users',
    metric: STATS.platformUsers,
    label: 'users on migrated platform',
    fullText: `${STATS.platformUsers} users on the platform I migrated`,
  },
  {
    id: 'payments',
    metric: 'Multi-tenant',
    label: '+ idempotent payments in prod',
    fullText: 'Multi-tenant + idempotent payments in production',
  },
] as const;
