import { Code2, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE, type SocialLink } from '@/data/profile';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

function getSocialIcon(id: SocialLink['id']) {
  switch (id) {
    case 'github':
      return <Github className="h-4 w-4" aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className="h-4 w-4" aria-hidden="true" />;
    case 'leetcode':
      return <Code2 className="h-4 w-4" aria-hidden="true" />;
    case 'email':
      return <Mail className="h-4 w-4" aria-hidden="true" />;
  }
}

interface SocialIconsProps {
  className?: string;
  showLabels?: boolean;
}

export function SocialIcons({ className, showLabels = false }: SocialIconsProps) {
  return (
    <ul className={cn('flex flex-wrap items-center gap-2.5', className)}>
      {PROFILE.socialLinks.map((link) => {
        const isExternal = link.id !== 'email';
        return (
          <li key={link.id}>
            <Tooltip>
              <TooltipTrigger asChild>
                <a
                  href={link.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  aria-label={`${link.label} (${link.handle})`}
                  className={cn(
                    'inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card/80 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:bg-secondary hover:text-foreground',
                    showLabels ? 'h-10 px-3.5' : 'h-10 w-10'
                  )}
                >
                  {getSocialIcon(link.id)}
                  {showLabels ? <span>{link.label}</span> : null}
                </a>
              </TooltipTrigger>
              <TooltipContent>{link.handle}</TooltipContent>
            </Tooltip>
          </li>
        );
      })}
    </ul>
  );
}
