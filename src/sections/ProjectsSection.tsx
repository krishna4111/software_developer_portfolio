import { Suspense, lazy, useState } from 'react';
import { ExternalLink, Layers, Lock } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '@/data/projects';
import { MotionReveal } from '@/components/MotionReveal';
import { SectionHeading } from '@/components/SectionHeading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const LazyProjectDialog = lazy(() => import('@/components/ProjectDialog'));

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-border/70 bg-card/20 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            index="04"
            eyebrow="Projects"
            title="Selected Systems & Case Studies"
            description="Production employer platforms (described at a high architectural level) alongside personal backend & streaming systems. Open any card to inspect its architecture flow."
          />
        </MotionReveal>

        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, idx) => {
            const isOddLast = PROJECTS.length % 2 !== 0 && idx === PROJECTS.length - 1;
            return (
              <MotionReveal
                key={project.id}
                delay={idx * 0.06}
                className={`flex ${isOddLast ? 'md:col-span-2' : ''}`}
              >
                <Card className="flex w-full flex-col transition-colors hover:border-primary/45">
                  <CardHeader className="pb-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge
                        variant={project.kind === 'Employer Work' ? 'accent' : 'secondary'}
                        className="font-mono text-[11px]"
                      >
                        {project.kind === 'Employer Work' ? (
                          <Lock className="mr-1 h-3 w-3" aria-hidden="true" />
                        ) : null}
                        {project.kind}
                      </Badge>
                      <span className="font-mono text-xs font-medium text-primary">
                        {project.summaryMetric}
                      </span>
                    </div>
                    <CardTitle className="pt-2 text-xl">{project.title}</CardTitle>
                    <CardDescription className="text-sm">{project.tagline}</CardDescription>
                  </CardHeader>

                  <CardContent className="flex-1 space-y-3.5 text-sm">
                    <div>
                      <p className="font-mono text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                        Problem
                      </p>
                      <p className="mt-1 leading-relaxed text-muted-foreground">
                        {project.problem}
                      </p>
                    </div>

                    <div>
                      <p className="font-mono text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                        Approach
                      </p>
                      <p className="mt-1 leading-relaxed text-muted-foreground">
                        {project.approach}
                      </p>
                    </div>

                    <div>
                      <p className="font-mono text-[11px] font-semibold tracking-wider text-primary uppercase">
                        Result
                      </p>
                      <p className="mt-1 leading-relaxed text-foreground">{project.result}</p>
                    </div>

                    <ul
                      className="flex flex-wrap gap-1.5 pt-1"
                      aria-label={`${project.title} technology stack`}
                    >
                      {project.stack.map((tech) => (
                        <li key={tech}>
                          <Badge variant="outline" className="font-mono text-[11px] font-normal">
                            {tech}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  </CardContent>

                  <CardFooter className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-4">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setSelectedProject(project)}
                    >
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Architecture Diagram</span>
                    </Button>

                    {project.links && project.links.length > 0 ? (
                      <div className="flex flex-wrap items-center gap-2">
                        {project.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-mono text-xs font-medium text-primary transition-colors hover:bg-accent"
                          >
                            <span>GitHub</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    ) : (
                      <span className="font-mono text-[11px] text-muted-foreground">
                        High-level case study
                      </span>
                    )}
                  </CardFooter>
                </Card>
              </MotionReveal>
            );
          })}
        </div>
      </div>

      {selectedProject ? (
        <Suspense fallback={null}>
          <LazyProjectDialog
            project={selectedProject}
            open={Boolean(selectedProject)}
            onOpenChange={(open) => {
              if (!open) {
                setSelectedProject(null);
              }
            }}
          />
        </Suspense>
      ) : null}
    </section>
  );
}
