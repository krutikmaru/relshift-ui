'use client';

import { Bell, Bookmark, Search, Settings } from 'lucide-react';
import { IconButton, IconLink } from '@/registry/ui/icon-button';

/** Live examples for the Icon Button page. The code shown beside each is in the MDX. */

const icon = { size: 20, strokeWidth: 2, absoluteStrokeWidth: true } as const;

export function IconButtonDemo() {
  return (
    <div className="flex items-center gap-x-2">
      <IconButton label="Search" shortcut={['⌘', 'K']}>
        <Search {...icon} />
      </IconButton>
      <IconButton label="Notifications">
        <Bell {...icon} />
      </IconButton>
      <IconLink href="#saved" label="Saved" onClick={(event) => event.preventDefault()}>
        <Bookmark {...icon} />
      </IconLink>
    </div>
  );
}

export function IconButtonColorDemo() {
  return (
    <div className="flex items-center gap-x-2">
      <IconButton label="Settings" className="text-text-secondary hover:text-text-primary">
        <Settings {...icon} />
      </IconButton>
      <IconButton label="Settings" disabled>
        <Settings {...icon} />
      </IconButton>
    </div>
  );
}
