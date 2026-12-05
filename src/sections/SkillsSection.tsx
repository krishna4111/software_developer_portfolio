import { SKILL_GROUPS, type SkillGroup } from '@/data/skills';
import { MotionReveal } from '@/components/MotionReveal';
import { SectionHeading } from '@/components/SectionHeading';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

function SkillGroupCard({ group }: { group: SkillGroup }) {
  return (
    <Card className="h-full transition-colors hover:border-primary/40">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-base font-semibold">{group.category}</CardTitle>
          {group.isLearning ? (
            <Badge variant="accent" className="font-mono text-[11px]">
              Growing
            </Badge>
          ) : (
            <span className="font-mono text-xs text-muted-foreground">
              {group.items.length} skills
            </span>
          )}
        </div>
        <CardDescription className="text-xs leading-relaxed">{group.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-wrap gap-2" aria-label={`${group.category} technologies`}>
          {group.items.map((skill) => (
            <li key={skill}>
              <Badge
                variant={group.isLearning ? 'outline' : 'secondary'}
                className="font-mono text-xs font-normal"
              >
                {skill}
              </Badge>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-border/70 bg-card/20 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <SectionHeading
            index="02"
            eyebrow="Skills"
            title="Technical Stack & Tools"
            description="Grouped by domain — strongest on Node.js backends, relational & document databases, async job queues, and production server operations."
          />
        </MotionReveal>

        <MotionReveal delay={0.05}>
          <Tabs defaultValue="all" className="w-full">
            <TabsList aria-label="Filter skill categories" className="mb-6">
              <TabsTrigger value="all">All</TabsTrigger>
              {SKILL_GROUPS.map((group) => (
                <TabsTrigger key={group.id} value={group.id}>
                  {group.category}
                </TabsTrigger>
              ))}
            </TabsList>

            <TabsContent value="all">
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {SKILL_GROUPS.map((group) => (
                  <SkillGroupCard key={group.id} group={group} />
                ))}
              </div>
            </TabsContent>

            {SKILL_GROUPS.map((group) => (
              <TabsContent key={group.id} value={group.id}>
                <div className="max-w-2xl">
                  <SkillGroupCard group={group} />
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </MotionReveal>
      </div>
    </section>
  );
}
