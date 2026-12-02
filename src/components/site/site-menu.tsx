'use client';

import { Menu } from '@base-ui/react/menu';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowUpRightIcon, DocumentIcon, GitHubIcon, MoreIcon, SparkleIcon } from '@/components/site/icons';
import { ThemeSwitch } from '@/components/site/theme-switch';
import { Tooltip } from '@/components/site/tooltip';
import { githubUrl } from '@/lib/shared';
import { cn } from '@/lib/utils';

/** Glass panel shared by every menu: 20px corners, grows from 95% out of the trigger. */
export const menuPopupClasses = cn(
  'flex origin-(--transform-origin) flex-col items-stretch overflow-hidden rounded-menu bg-glass-background-primary text-glass-text-primary shadow-glass backdrop-blur-glass outline-none select-none selection:bg-glass-selection',
  'transition-[opacity,scale] duration-150 ease-out data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0',
);

/** 36px row with a 12px highlight that follows the pointer and the arrow keys. */
export const menuItemClasses =
  'flex h-9 cursor-pointer items-center gap-x-2 rounded-xl px-2.5 type-body-bold text-glass-text-primary outline-none data-highlighted:bg-glass-background-primary-hover [&_svg]:size-5 [&_svg]:shrink-0';

function Row({ href, icon, children, external }: { href: string; icon: ReactNode; children: ReactNode; external?: boolean }) {
  return (
    <Menu.LinkItem
      className={menuItemClasses}
      render={external ? <a href={href} target="_blank" rel="noreferrer" /> : <Link href={href} />}
    >
      <span className="text-glass-text-secondary">{icon}</span>
      <span className="grow truncate">{children}</span>
      {external && <ArrowUpRightIcon className="text-glass-text-secondary" />}
    </Menu.LinkItem>
  );
}

/** The header's "More" button and its menu: theme, links and the licence. */
export function SiteMenu() {
  return (
    <Menu.Root>
      <Tooltip content="More">
        <Menu.Trigger
          aria-label="More"
          className="flex size-9 cursor-pointer items-center justify-center rounded-full text-text-primary outline-none focus-visible:ring-4 focus-visible:ring-focus-ring"
        >
          <MoreIcon />
        </Menu.Trigger>
      </Tooltip>
      <Menu.Portal>
        <Menu.Positioner side="bottom" align="end" sideOffset={16} className="z-50">
          <Menu.Popup className={cn(menuPopupClasses, 'w-60')}>
            <div className="flex h-14 items-center justify-between gap-x-2 px-[18px]">
              <span className="type-body-bold">Theme</span>
              <ThemeSwitch />
            </div>
            <Menu.Separator className="h-px bg-glass-divider" />
            <Menu.Group className="flex flex-col p-2">
              <Row href="/docs/changelog" icon={<SparkleIcon />}>
                Changelog
              </Row>
              <Row href="/llms.txt" icon={<DocumentIcon />} external>
                llms.txt
              </Row>
              <Row href={githubUrl} icon={<GitHubIcon />} external>
                GitHub
              </Row>
            </Menu.Group>
            <Menu.Separator className="h-px bg-glass-divider" />
            <div className="flex h-11 items-center justify-between px-[18px] type-caption-bold text-glass-text-secondary">
              <span>MIT License</span>
              <span>v0.1.0</span>
            </div>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
