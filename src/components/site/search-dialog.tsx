'use client';

import {
  SearchDialog as Root,
  SearchDialogContent,
  SearchDialogHeader,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogListItem,
  SearchDialogOverlay,
  type SearchItemType,
  type SharedProps,
} from 'fumadocs-ui/components/dialog/search';
import { useDocsSearch } from 'fumadocs-core/search/client';
import { fetchClient } from 'fumadocs-core/search/client/fetch';
import { useMemo } from 'react';
import { cn } from '@/lib/utils';

/** Shown before anything is typed. */
const suggestions: SearchItemType[] = [
  { type: 'page', id: 'introduction', content: 'Introduction', url: '/docs' },
  { type: 'page', id: 'installation', content: 'Installation', url: '/docs/installation' },
  { type: 'page', id: 'theming', content: 'Theming', url: '/docs/theming' },
  { type: 'page', id: 'button', content: 'Button', url: '/docs/components/button' },
];

/*
 * Fumadocs draws results with its own `fd-*` colours. Pointing those at the
 * glass tokens lets its results sit on the dark glass panel unchanged.
 */
const glassColors = cn(
  '[--color-fd-foreground:var(--glass-text-primary)] [--color-fd-popover-foreground:var(--glass-text-primary)]',
  '[--color-fd-primary:var(--glass-text-primary)] [--color-fd-muted-foreground:var(--glass-text-secondary)]',
  '[--color-fd-accent:var(--glass-background-secondary)] [--color-fd-accent-foreground:var(--glass-text-primary)]',
  '[--color-fd-secondary:var(--glass-background-secondary)] [--color-fd-border:var(--glass-divider)]',
);

/**
 * Search: dark glass in both themes, 816px wide and 120px from the top from
 * 768px up, near full screen on phones. The page behind blurs by 4px.
 */
export function SearchDialog(props: SharedProps) {
  const client = useMemo(() => fetchClient({ api: '/api/search' }), []);
  const search = useDocsSearch({ client });

  return (
    <Root {...search} {...props}>
      <SearchDialogOverlay className="bg-background-backdrop [--enter-opacity:0] [--exit-opacity:0] data-closed:animate-exit data-open:animate-enter" />
      <SearchDialogContent
        className={cn(
          'top-3 w-[calc(100%-24px)] max-w-[816px] rounded-3xl border-0 bg-glass-background-primary text-glass-text-primary shadow-glass backdrop-blur-glass md:top-[120px]',
          '[--enter-opacity:0] [--enter-scale:0.98] [--enter-x:-50%] [--exit-opacity:0] [--exit-scale:0.98] [--exit-x:-50%] data-closed:animate-exit data-open:animate-enter',
          'selection:bg-glass-selection',
          glassColors,
        )}
      >
        <SearchDialogHeader className="gap-3 px-6 py-5">
          <SearchDialogInput
            placeholder="Search docs..."
            className="text-[16px] type-body text-glass-text-primary placeholder:text-glass-text-secondary"
          />
          <kbd className="rounded-sm bg-glass-background-secondary px-1.5 py-0.5 font-sans type-caption-bold text-glass-text-secondary">
            Esc
          </kbd>
        </SearchDialogHeader>
        <SearchDialogList
          defaultItems={suggestions}
          className="[&>div]:max-h-[min(540px,calc(100dvh-160px))] [&>div]:p-3"
          Item={({ item, onClick }) => (
            <SearchDialogListItem
              item={item}
              onClick={onClick}
              className="rounded-xl px-3 py-2.5 type-body [&_.prose]:text-[15px]"
            />
          )}
        />
      </SearchDialogContent>
    </Root>
  );
}
