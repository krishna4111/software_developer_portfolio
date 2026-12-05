import { ArrowRight, Download, MapPin, Server } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { HERO_PROOF_STATS } from '@/data/stats';
import { RotatingRole } from '@/components/RotatingRole';
import { SocialIcons } from '@/components/SocialIcons';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/70 bg-subtle-grid pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      {/* Subtle radial teal atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-primary/30 bg-accent/60 px-3.5 py-1.5 text-xs font-medium text-accent-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                {PROFILE.name}
              </h1>
              <div aria-label={PROFILE.headline} className="space-y-1.5 font-mono">
                <div className="text-lg font-semibold sm:text-xl">
                  <RotatingRole roles={PROFILE.roles} intervalMs={PROFILE.roleRotationIntervalMs} />
                </div>
                <p className="text-sm font-medium text-foreground/90 sm:text-base">
                  {PROFILE.coreStackLine}
                </p>
              </div>
              <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {PROFILE.heroPositioning}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className={cn(buttonVariants({ variant: 'default', size: 'lg' }))}
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.resumeUrl}
                download
                className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="pt-1">
              <SocialIcons />
            </div>
          </div>

          {/* Engineering summary card on desktop/tablet */}
          <div className="lg:col-span-5">
            <Card className="border-border/90 bg-card/90 shadow-lg backdrop-blur-xs">
              <div className="flex items-center justify-between border-b border-border/80 px-5 py-3.5">
                <div className="flex items-center gap-2 font-mono text-xs font-medium text-muted-foreground">
                  <Server className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>fullstack-profile.ts</span>
                </div>
                <Badge variant="accent" className="font-mono text-[11px]">
                  Backend-Focused
                </Badge>
              </div>
              <CardContent className="space-y-3.5 p-5 font-mono text-xs leading-relaxed">
                <div className="space-y-1">
                  <p className="text-muted-foreground">{'// Backend & Architecture'}</p>
                  <p className="text-foreground">
                    Node.js · Express · NestJS · Koa.js · REST · WebSockets · Microservices
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-muted-foreground">{'// Frontend & State'}</p>
                  <p className="text-foreground">
                    React.js · Next.js · TypeScript · Redux · Redux Toolkit · RTK Query · TanStack
                    Query · Tailwind CSS
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-muted-foreground">{'// Data, Cache & Queues'}</p>
                  <p className="text-foreground">
                    MySQL · PostgreSQL · Supabase (pgvector) · MongoDB · Prisma · Redis · BullMQ ·
                    RabbitMQ
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-muted-foreground">{'// Ownership Scope'}</p>
                  <p className="text-foreground">
                    Schema design → Multi-tenant APIs → Idempotent billing → VPS &amp; PM2 deploys
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* 4 proof stats */}
        <ul
          aria-label="Key production metrics"
          className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {HERO_PROOF_STATS.map((stat) => (
            <li
              key={stat.id}
              className="rounded-xl border border-border bg-card/85 p-4 shadow-xs transition-colors hover:border-primary/40"
            >
              <p className="font-mono text-lg font-semibold tracking-tight text-primary">
                {stat.metric}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
