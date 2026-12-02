import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Frame for live component examples in MDX docs pages. */
export function Preview({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'not-prose my-6 flex min-h-40 flex-wrap items-center justify-center gap-3 rounded-xl border bg-background p-8',
        className,
      )}
    >
      {children}
    </div>
  );
}
