import { ArrowDown, ArrowRight } from 'lucide-react';
import type { DiagramStep } from '@/data/projects';

interface ArchitectureDiagramProps {
  title: string;
  summary: string;
  flows: readonly DiagramStep[];
}

export function ArchitectureDiagram({ title, summary, flows }: ArchitectureDiagramProps) {
  return (
    <figure className="rounded-xl border border-border bg-background/80 p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
          System Architecture
        </span>
        <span className="font-mono text-[11px] text-muted-foreground">High-level flow</span>
      </div>

      <div className="space-y-3" role="group" aria-label={`${title} architecture diagram`}>
        {flows.map((step, index) => (
          <div
            key={`${step.from}-${index}`}
            className="rounded-lg border border-border/80 bg-card/70 p-3 sm:p-3.5"
          >
            <div className="flex flex-col items-stretch gap-2.5 sm:flex-row sm:items-center sm:gap-3">
              {/* Source Node */}
              <div className="flex min-w-0 shrink-0 items-center justify-center rounded-md border border-primary/35 bg-accent/60 px-3 py-2 text-center font-mono text-xs font-semibold text-accent-foreground sm:min-w-[140px]">
                {step.from}
              </div>

              {/* Arrow + Label */}
              <div className="flex flex-col items-center justify-center gap-1 px-1 text-muted-foreground sm:min-w-[120px]">
                {step.arrowLabel ? (
                  <span className="text-center font-mono text-[11px] leading-tight text-muted-foreground">
                    {step.arrowLabel}
                  </span>
                ) : null}
                <div className="flex items-center justify-center text-primary">
                  <ArrowDown className="h-4 w-4 sm:hidden" aria-hidden="true" />
                  <ArrowRight className="hidden h-4 w-4 sm:block" aria-hidden="true" />
                </div>
              </div>

              {/* Target Nodes */}
              <div className="flex flex-1 flex-wrap items-center gap-2">
                {step.to.map((target) => (
                  <div
                    key={target}
                    className="flex-1 min-w-[125px] rounded-md border border-border bg-secondary/70 px-3 py-2 text-center font-mono text-xs font-medium text-foreground"
                  >
                    {target}
                  </div>
                ))}
              </div>
            </div>

            {step.note ? (
              <p className="mt-2.5 border-t border-border/60 pt-2 font-mono text-[11px] leading-relaxed text-muted-foreground">
                ↳ {step.note}
              </p>
            ) : null}
          </div>
        ))}
      </div>

      <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">
        {summary}
      </figcaption>
    </figure>
  );
}
