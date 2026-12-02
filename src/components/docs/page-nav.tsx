import type * as PageTree from 'fumadocs-core/page-tree';
import Link from 'next/link';
import { ArrowLeftIcon, ArrowRightIcon } from '@/components/site/icons';
import { cn } from '@/lib/utils';

/** Previous and next pages as two tinted 24px-corner cells. */
export function PageNav({ previous, next }: { previous?: PageTree.Item; next?: PageTree.Item }) {
  if (!previous && !next) return null;
  return (
    <nav aria-label="Pages" className="mt-16 grid grid-cols-1 gap-3 min-720:grid-cols-2">
      {previous ? <Cell item={previous} direction="previous" /> : <span className="max-720:hidden" />}
      {next && <Cell item={next} direction="next" />}
    </nav>
  );
}

function Cell({ item, direction }: { item: PageTree.Item; direction: 'previous' | 'next' }) {
  const next = direction === 'next';
  return (
    <Link
      href={item.url}
      className={cn(
        'group flex flex-col gap-y-1 rounded-3xl bg-background-secondary px-6 py-5 transition-colors ease-out outline-none hover:bg-background-secondary-hover focus-visible:ring-4 focus-visible:ring-focus-ring',
        next && 'items-end text-end',
      )}
    >
      <span className="flex items-center gap-x-1 type-compact text-text-secondary [&_svg]:size-4">
        {!next && <ArrowLeftIcon />}
        {next ? 'Next' : 'Previous'}
        {next && <ArrowRightIcon />}
      </span>
      <span className="type-body-bold text-text-primary">{item.name}</span>
    </Link>
  );
}
