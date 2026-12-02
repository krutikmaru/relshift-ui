import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * Frame for live examples in MDX: the page colour inside a 1px hairline,
 * 28px corners like a gallery cell, so components show on the surface they
 * are used on.
 */
export function Preview({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'not-prose my-6 flex min-h-60 flex-wrap items-center justify-center gap-3 rounded-cell bg-background-primary p-10 inset-ring inset-ring-border-secondary',
        className,
      )}
    >
      {children}
    </div>
  );
}
