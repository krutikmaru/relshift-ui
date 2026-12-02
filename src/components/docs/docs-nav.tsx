'use client';

import type * as PageTree from 'fumadocs-core/page-tree';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Fragment } from 'react';
import { cn } from '@/lib/utils';

/**
 * The docs page list: section headings in 14px grey, then 32px rows of 16px
 * semibold links. A row is grey text until hovered (primary text, no tint, so
 * a hovered row next to the current one doesn't read as a second tinted pill)
 * or current (tint and primary text). Rows pad 12px each side, so callers
 * pull the nav out by 12px to keep the labels on the page's left edge. Used
 * by the sidebar and the phone menu.
 */
export function DocsNav({ tree, className }: { tree: PageTree.Root; className?: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Docs" className={className}>
      <ul className="flex flex-col gap-y-0.5">
        <Nodes nodes={tree.children} pathname={pathname} depth={0} />
      </ul>
    </nav>
  );
}

function Nodes({ nodes, pathname, depth }: { nodes: PageTree.Node[]; pathname: string; depth: number }) {
  return nodes.map((node, i) => {
    if (node.type === 'separator') return <Heading key={i}>{node.name}</Heading>;
    if (node.type === 'page') return <Item key={node.url} item={node} pathname={pathname} depth={depth} />;
    return (
      <Fragment key={i}>
        <Heading>{node.name}</Heading>
        {node.index && <Item item={node.index} pathname={pathname} depth={depth} />}
        <Nodes nodes={node.children} pathname={pathname} depth={depth + 1} />
      </Fragment>
    );
  });
}

function Heading({ children }: { children: PageTree.Node['name'] }) {
  if (!children) return null;
  return <li className="flex h-8 items-end px-3 pb-1 type-compact text-text-secondary not-first:mt-6">{children}</li>;
}

function Item({ item, pathname, depth }: { item: PageTree.Item; pathname: string; depth: number }) {
  const current = item.url === pathname;
  return (
    <li style={depth > 1 ? { paddingInlineStart: (depth - 1) * 12 } : undefined}>
      <Link
        href={item.url}
        aria-current={current ? 'page' : undefined}
        {...(item.external && { target: '_blank', rel: 'noreferrer' })}
        className={cn(
          'flex h-8 items-center gap-x-2 rounded-lg px-3 type-body-bold transition-colors ease-out outline-none focus-visible:ring-4 focus-visible:ring-focus-ring [&_svg]:size-5 [&_svg]:shrink-0',
          current
            ? 'bg-background-tertiary text-text-primary'
            : 'text-text-secondary hover:text-text-primary',
        )}
      >
        {item.icon}
        <span className="truncate">{item.name}</span>
      </Link>
    </li>
  );
}
