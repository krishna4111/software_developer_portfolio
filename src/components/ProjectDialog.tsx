import { ExternalLink, Lock } from 'lucide-react';
import type { ProjectCaseStudy } from '@/data/projects';
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

interface ProjectDialogProps {
  project: ProjectCaseStudy | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProjectDialog({ project, open, onOpenChange }: ProjectDialogProps) {
  if (!project) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant={project.kind === 'Employer Work' ? 'accent' : 'secondary'}
              className="font-mono text-[11px]"
            >
              {project.kind}
            </Badge>
            <span className="font-mono text-xs text-primary">{project.summaryMetric}</span>
          </div>
          <DialogTitle className="pt-1 text-2xl">{project.title}</DialogTitle>
          <DialogDescription className="text-sm">{project.tagline}</DialogDescription>
        </DialogHeader>

        {project.confidentialityNote ? (
          <div className="mt-3 flex items-start gap-2 rounded-lg border border-border bg-secondary/50 p-3 text-xs text-muted-foreground">
            <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
            <span>{project.confidentialityNote}</span>
          </div>
        ) : null}

        <div className="mt-4 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-border/80 bg-background/60 p-4">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
                Problem
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {project.problem}
              </p>
            </div>
            <div className="rounded-lg border border-border/80 bg-background/60 p-4">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
                Result
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground">{project.result}</p>
            </div>
          </div>

          <div className="rounded-lg border border-border/80 bg-background/60 p-4">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-primary uppercase">
              Approach &amp; Implementation
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {project.approach}
            </p>
          </div>

          <ArchitectureDiagram
            title={project.title}
            summary={project.diagramSummary}
            flows={project.diagramFlows}
          />

          <Separator />

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <ul className="flex flex-wrap gap-1.5" aria-label={`${project.title} tech stack`}>
              {project.stack.map((tech) => (
                <li key={tech}>
                  <Badge variant="secondary" className="font-mono text-xs font-normal">
                    {tech}
                  </Badge>
                </li>
              ))}
            </ul>

            {project.links && project.links.length > 0 ? (
              <div className="flex shrink-0 flex-wrap gap-2">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ variant: 'default', size: 'sm' }))}
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
export default ProjectDialog;
