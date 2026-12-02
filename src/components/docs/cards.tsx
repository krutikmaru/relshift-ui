import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRightIcon } from '@/components/site/icons';

export function Cards({ children }: { children: ReactNode }) {
  return <div className="not-prose my-6 grid grid-cols-1 gap-3 min-720:grid-cols-2">{children}</div>;
}

/** A linked card: tinted, 24px corners, 24px padding, the arrow nudges right on hover. */
export function Card({ title, description, href }: { title: ReactNode; description?: ReactNode; href: string }) {
  return (
    <Link
      href={href}
      data-card=""
      className="group flex flex-col gap-y-1 rounded-card bg-background-secondary p-6 transition-colors ease-out outline-none hover:bg-background-secondary-hover focus-visible:ring-4 focus-visible:ring-focus-ring"
    >
      <span className="flex items-center justify-between gap-x-2 type-body-bold text-text-primary">
        {title}
        <ArrowRightIcon className="size-4 shrink-0 text-text-secondary transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
      </span>
      {description && <span className="type-compact text-text-secondary">{description}</span>}
    </Link>
  );
}
