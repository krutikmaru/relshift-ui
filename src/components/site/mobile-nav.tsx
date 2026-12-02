'use client';

import { Dialog } from '@base-ui/react/dialog';
import type * as PageTree from 'fumadocs-core/page-tree';
import Link from 'next/link';
import { useState } from 'react';
import { DocsNav } from '@/components/docs/docs-nav';
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from '@/components/site/icons';
import { buttonVariants } from '@/registry/ui/button';
import { githubUrl, proUrl, signInUrl } from '@/lib/shared';
import { cn } from '@/lib/utils';

/**
 * Below 1024px: a menu button that opens the docs list as a bottom sheet. The
 * sheet rises on the iOS curve (500ms) and closes when a link is followed.
 */
export function MobileNav({ tree, className }: { tree: PageTree.Root; className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label="Menu"
        className={cn(
          'flex size-9 cursor-pointer items-center justify-center rounded-full text-text-primary outline-none focus-visible:ring-4 focus-visible:ring-focus-ring',
          className,
        )}
      >
        <MenuIcon />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-background-overlay transition-opacity duration-500 ease-sheet data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed inset-x-0 bottom-0 z-50 flex max-h-[calc(100dvh-28px)] flex-col rounded-t-2xl bg-background-modal outline-none transition-[translate] duration-500 ease-sheet data-ending-style:translate-y-full data-starting-style:translate-y-full motion-reduce:transition-none">
          {/* iOS grabber. */}
          <span aria-hidden className="absolute top-1.5 left-1/2 h-[5px] w-9 -translate-x-1/2 rounded-full bg-text-tertiary/40" />
          <div className="flex h-14 shrink-0 items-center justify-between ps-5 pe-3">
            <Dialog.Title className="type-body-bold">Menu</Dialog.Title>
            <Dialog.Close aria-label="Close" className="group size-9 cursor-pointer p-1 outline-none">
              <span className="flex size-full items-center justify-center rounded-full bg-background-secondary text-text-secondary transition-colors ease-out group-hover:bg-background-secondary-hover group-focus-visible:ring-4 group-focus-visible:ring-focus-ring">
                <CloseIcon className="size-4" />
              </span>
            </Dialog.Close>
          </div>
          <div
            className="overflow-y-auto overscroll-contain px-5 pt-2 pb-[max(20px,env(safe-area-inset-bottom))]"
            onClick={(event) => {
              if ((event.target as Element).closest('a')) setOpen(false);
            }}
          >
            <DocsNav tree={tree} className="-mx-3" />
            <div className="mt-6 border-t border-divider pt-4">
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 items-center justify-between type-body-bold text-text-secondary transition-colors ease-out hover:text-text-primary"
              >
                GitHub
                <ArrowUpRightIcon />
              </a>
            </div>
            <div className="mt-4 flex gap-x-2">
              <Link href={signInUrl} className={buttonVariants({ variant: 'secondary', size: 'large', className: 'flex-1' })}>
                Sign in
              </Link>
              <Link href={proUrl} className={buttonVariants({ size: 'large', className: 'flex-1' })}>
                Get Pro
              </Link>
            </div>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
