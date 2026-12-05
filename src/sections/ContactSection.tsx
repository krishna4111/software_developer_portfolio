import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { MotionReveal } from '@/components/MotionReveal';
import { SectionHeading } from '@/components/SectionHeading';
import { SocialIcons } from '@/components/SocialIcons';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback if clipboard permissions are restricted
      setCopied(false);
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-border/70 bg-card/20 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            index="06"
            eyebrow="Contact"
            title={PROFILE.contact.heading}
            description={PROFILE.contact.description}
          />
        </MotionReveal>

        <MotionReveal delay={0.05}>
          <Card className="border-primary/25 bg-card/90">
            <CardContent className="flex flex-col items-start justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-center">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className={cn(buttonVariants({ variant: 'default', size: 'lg' }))}
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{PROFILE.contact.ctaLabel}</span>
                </a>

                <Button variant="outline" size="lg" onClick={handleCopyEmail}>
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                      <span>Email copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy email</span>
                    </>
                  )}
                </Button>

                <span className="sr-only" aria-live="polite">
                  {copied ? `Copied ${PROFILE.email} to clipboard` : ''}
                </span>
              </div>

              <SocialIcons showLabels />
            </CardContent>
          </Card>
        </MotionReveal>
      </div>
    </section>
  );
}
