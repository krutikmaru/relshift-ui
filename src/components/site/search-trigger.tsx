'use client';

import { useSearchContext } from 'fumadocs-ui/contexts/search';
import { SearchIcon } from '@/components/site/icons';
import { cn } from '@/lib/utils';

/**
 * The header's search bar: a grey pill that opens the search dialog (⌘K
 * works too). 48px tall from 840px up, 40px on phones.
 */
export function SearchTrigger({ className }: { className?: string }) {
  const { setOpenSearch } = useSearchContext();
  return (
    <button
      type="button"
      onClick={() => setOpenSearch(true)}
      className={cn(
        'relative flex h-10 w-full min-w-0 cursor-pointer items-center justify-start gap-x-2 rounded-3xl bg-background-tertiary px-4 pr-10 text-text-tertiary transition-colors ease-out outline-none hover:bg-background-tertiary-hover focus-visible:ring-4 focus-visible:ring-focus-ring',
        'min-840:h-12 min-840:gap-x-3 min-840:px-5 min-840:pr-12',
        className,
      )}
    >
      <SearchIcon className="size-4 shrink-0 text-text-primary min-840:size-5" />
      <span className="hidden truncate type-body min-840:block">Search docs...</span>
      <span className="truncate type-compact-bold min-840:hidden">Search</span>
    </button>
  );
}
