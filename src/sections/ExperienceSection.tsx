import { Briefcase, ExternalLink, MapPin } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '@/data/experience';
import { MotionReveal } from '@/components/MotionReveal';
import { SectionHeading } from '@/components/SectionHeading';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-20 border-t border-border/70 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            index="03"
            eyebrow="Experience"
            title="Production & Internship Timeline"
            description="Impact-focused engineering across backend migrations, multi-tenant data isolation, payment systems, and reliable job pipelines."
          />
        </MotionReveal>

        <ol className="relative space-y-8 border-l border-border pl-6 sm:pl-8">
          {EXPERIENCE_ITEMS.map((item, idx) => (
            <li key={item.id} className="relative">
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className={`absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 sm:-left-[39px] ${
                  item.current
                    ? 'border-primary bg-primary shadow-[0_0_0_4px_color-mix(in_srgb,var(--primary)_20%,transparent)]'
                    : 'border-border bg-card'
                }`}
              />

              <MotionReveal delay={idx * 0.06}>
                <Card className="transition-colors hover:border-primary/40">
                  <CardHeader className="pb-3">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <CardTitle className="text-lg sm:text-xl">{item.role}</CardTitle>
                          <Badge
                            variant={item.current ? 'accent' : 'outline'}
                            className="font-mono text-[11px]"
                          >
                            {item.type}
                          </Badge>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                            <Briefcase className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                            {item.company}
                          </span>
                          {item.location ? (
                            <span className="inline-flex items-center gap-1 text-xs">
                              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                              {item.location}
                            </span>
                          ) : null}
                        </div>
                      </div>

                      <div className="flex flex-col items-start gap-2 sm:items-end">
                        <span className="font-mono text-xs font-medium text-primary">
                          {item.period}
                        </span>
                        {item.certificateUrl ? (
                          <a
                            href={item.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-md border border-border bg-secondary/70 px-2.5 py-1 font-mono text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
                          >
                            <span>{item.certificateLabel ?? 'Certificate'}</span>
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <ul className="space-y-2.5 text-sm leading-relaxed text-muted-foreground">
                      {item.bullets.map((bullet, bulletIdx) => (
                        <li key={bulletIdx} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </MotionReveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
