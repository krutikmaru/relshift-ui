'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export const primaryNav = [
  { href: '/docs', label: 'Docs', match: (path: string) => path.startsWith('/docs') && !path.startsWith('/docs/components') },
  { href: '/docs/components/button', label: 'Components', match: (path: string) => path.startsWith('/docs/components') },
];

/** Header links: 16px semibold, grey until current or hovered. */
export function HeaderNav({ className }: { className?: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className={cn('flex items-center gap-x-6', className)}>
      {primaryNav.map((item) => {
        const current = item.match(pathname);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={current ? 'page' : undefined}
            className={cn(
              'rounded-sm type-body-bold whitespace-nowrap transition-colors ease-out outline-none hover:text-text-primary focus-visible:ring-4 focus-visible:ring-focus-ring',
              current ? 'text-text-primary' : 'text-text-tertiary',
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
