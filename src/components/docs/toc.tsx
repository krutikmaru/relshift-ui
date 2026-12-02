'use client';

import { TOCItem, type TOCItemType } from 'fumadocs-core/toc';

/** "On this page": 14px semibold links, grey until their section is in view. */
export function Toc({ items }: { items: TOCItemType[] }) {
  if (items.length === 0) return null;
  return (
    <nav aria-label="On this page" className="flex flex-col gap-y-2">
      <p className="type-compact text-text-secondary">On this page</p>
      <ul className="flex flex-col">
        {items.map((item) => (
          <li key={item.url} style={{ paddingInlineStart: Math.max(0, item.depth - 2) * 12 }}>
            <TOCItem
              href={item.url}
              className="block rounded-sm py-1 type-compact-bold text-text-tertiary transition-colors ease-out outline-none hover:text-text-primary focus-visible:ring-4 focus-visible:ring-focus-ring data-[active=true]:text-text-primary"
            >
              {item.title}
            </TOCItem>
          </li>
        ))}
      </ul>
    </nav>
  );
}
