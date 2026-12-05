import { ArrowUp } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { Separator } from '@/components/ui/separator';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/80 bg-card/30">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="text-sm font-medium text-foreground">
              © {currentYear} {PROFILE.footer.copyrightHolder}. All rights reserved.
            </p>
            <p className="font-mono text-xs text-muted-foreground">{PROFILE.footer.note}</p>
          </div>
          <div className="flex items-center gap-4">
            <Separator orientation="vertical" className="hidden h-5 sm:block" />
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-mono text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
