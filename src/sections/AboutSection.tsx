import { GraduationCap } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { MotionReveal } from '@/components/MotionReveal';
import { SectionHeading } from '@/components/SectionHeading';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading index="01" eyebrow="About" title={PROFILE.aboutTitle} />
        </MotionReveal>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <MotionReveal className="space-y-4 lg:col-span-7">
            {PROFILE.aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-muted-foreground sm:text-[1.05rem]"
              >
                {paragraph}
              </p>
            ))}
          </MotionReveal>

          <MotionReveal delay={0.08} className="space-y-4 lg:col-span-5">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
                  Quick Facts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <dl className="space-y-3">
                  {PROFILE.quickFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex flex-col gap-0.5 border-b border-border/60 pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <dt className="font-mono text-xs text-muted-foreground">{fact.label}</dt>
                      <dd className="text-sm font-medium text-foreground">{fact.value}</dd>
                    </div>
                  ))}
                </dl>

                <Separator className="my-2" />

                <div className="flex items-start gap-3 pt-1">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-accent text-primary">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-foreground">
                      {PROFILE.education.degree}
                    </p>
                    <p className="text-xs text-muted-foreground">{PROFILE.education.institution}</p>
                    <p className="font-mono text-xs text-primary">
                      {PROFILE.education.period} · CGPA {PROFILE.education.cgpa}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
