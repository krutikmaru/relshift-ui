import { DocsNav } from '@/components/docs/docs-nav';
import { SiteHeader } from '@/components/site/site-header';
import { source } from '@/lib/source';

/**
 * Docs shell: the site header, then the page list pinned on the left (from
 * 1024px up) and the page. Each page adds its own "On this page" column.
 */
export default function Layout({ children }: LayoutProps<'/docs'>) {
  return (
    <>
      <SiteHeader />
      <div className="px-container mx-auto flex w-full max-w-(--max-page-width) grow gap-x-12 min-1280:gap-x-16">
        <aside className="hidden w-(--docs-sidebar-width) shrink-0 min-1024:block">
          {/* -mx-4 px-1: the rows' 12px padding hangs into the gutter, with 4px spare so the scroller doesn't clip the focus ring. */}
          <div className="sticky top-(--header-height) -mx-4 max-h-[calc(100dvh-var(--header-height))] scrollbar-none overflow-y-auto overscroll-contain px-1 py-8">
            <DocsNav tree={source.getPageTree()} />
          </div>
        </aside>
        <main id="main" className="min-w-0 flex-1 pt-8 pb-24">
          {children}
        </main>
      </div>
    </>
  );
}
