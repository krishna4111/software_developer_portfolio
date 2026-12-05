import { CheckCircle2, Database, Gauge, ShieldCheck, Terminal, Workflow } from 'lucide-react';
import { ENGINEERING_PRACTICES, type EngineeringPractice } from '@/data/practices';
import { MotionReveal } from '@/components/MotionReveal';
import { SectionHeading } from '@/components/SectionHeading';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

function renderPracticeIcon(iconName: EngineeringPractice['iconName']) {
  const iconClass = 'h-4 w-4 text-primary';
  switch (iconName) {
    case 'shield-check':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'database':
      return <Database className={iconClass} aria-hidden="true" />;
    case 'gauge':
      return <Gauge className={iconClass} aria-hidden="true" />;
    case 'workflow':
      return <Workflow className={iconClass} aria-hidden="true" />;
    case 'terminal':
      return <Terminal className={iconClass} aria-hidden="true" />;
    case 'check-circle':
      return <CheckCircle2 className={iconClass} aria-hidden="true" />;
  }
}

export function PracticesSection() {
  return (
    <section id="practices" className="scroll-mt-20 border-t border-border/70 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            index="05"
            eyebrow="Engineering Practices"
            title="How I Build for Production"
            description="Practical habits forged from owning backend systems end-to-end — from schema isolation to predictable deployments."
          />
        </MotionReveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ENGINEERING_PRACTICES.map((practice, idx) => (
            <MotionReveal key={practice.id} delay={idx * 0.04} className="flex">
              <Card className="w-full transition-colors hover:border-primary/40">
                <CardHeader className="pb-2">
                  <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-primary/30 bg-accent">
                    {renderPracticeIcon(practice.iconName)}
                  </div>
                  <CardTitle className="text-base">{practice.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {practice.summary}
                  </p>
                </CardContent>
              </Card>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
