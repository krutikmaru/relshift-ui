import type { SVGProps } from 'react';
import { cn } from '@/lib/utils';

/** Relshift bolt. Fills with `currentColor`; size it by height (`h-6 w-auto`). */
export function LogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M11.871 0L21.725 0L13.725 8L20.259 8L5.037 24L7.7 8L2.275 8C2.275 4 6.811 0 11.871 0Z" />
    </svg>
  );
}

/** Bolt and wordmark, 24px tall. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('flex items-center gap-x-1.5 text-text-primary', className)}>
      <LogoMark className="h-6 w-auto" />
      <span className="type-feature-bold whitespace-nowrap">Relshift</span>
    </span>
  );
}
