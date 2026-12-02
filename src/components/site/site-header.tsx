import Link from 'next/link';
import { HeaderNav } from '@/components/site/header-nav';
import { GitHubIcon } from '@/components/site/icons';
import { Logo } from '@/components/site/logo';
import { MobileNav } from '@/components/site/mobile-nav';
import { SearchTrigger } from '@/components/site/search-trigger';
import { SiteMenu } from '@/components/site/site-menu';
import { Tooltip } from '@/components/site/tooltip';
import { buttonVariants } from '@/registry/ui/button';
import { githubUrl, proUrl, signInUrl } from '@/lib/shared';
import { source } from '@/lib/source';
import { cn } from '@/lib/utils';

const iconButton =
  'flex size-9 items-center justify-center rounded-full text-text-primary outline-none focus-visible:ring-4 focus-visible:ring-focus-ring';

/**
 * Sticky header: logo and links, the search pill centred (up to 520px), then
 * GitHub, More, Sign in and Get Pro. 72px from 840px up; one 56px row on
 * phones, where the links and both buttons move into the menu sheet.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-background-primary max-840:border-b max-840:border-divider">
      <div className="px-container mx-auto grid h-(--header-height) w-full max-w-(--max-page-width) grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2 min-720:gap-x-3 min-840:grid-cols-[1fr_minmax(auto,520px)_1fr]">
        <div className="flex items-center gap-x-8">
          <Link
            href="/"
            aria-label="Relshift UI home"
            className="rounded-sm outline-none focus-visible:ring-4 focus-visible:ring-focus-ring"
          >
            <Logo className="max-720:[&>span]:hidden" />
          </Link>
          <HeaderNav className="hidden min-1024:flex" />
        </div>

        <div className="min-w-0 px-1 py-2">
          <SearchTrigger />
        </div>

        <div className="flex items-center justify-end gap-x-4">
          <div className="flex items-center gap-x-2">
            <Tooltip content="GitHub">
              <a href={githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub" className={cn(iconButton, 'hidden min-720:flex')}>
                <GitHubIcon />
              </a>
            </Tooltip>
            <SiteMenu />
            <MobileNav tree={source.getPageTree()} className="min-1024:hidden" />
          </div>
          <div className="hidden items-center gap-x-2 min-1024:flex">
            <Link href={signInUrl} className={buttonVariants({ variant: 'secondary' })}>
              Sign in
            </Link>
            <Link href={proUrl} className={buttonVariants()}>
              Get Pro
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
