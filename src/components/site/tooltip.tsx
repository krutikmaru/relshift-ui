'use client';

import { Tooltip as Primitive } from '@base-ui/react/tooltip';
import type { ReactElement, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Mount once near the root. Tooltips open at once on hover or focus. */
export function TooltipProvider({ children }: { children: ReactNode }) {
  return <Primitive.Provider delay={0}>{children}</Primitive.Provider>;
}

type TooltipProps = {
  content: ReactNode;
  /** Key caps after the text, e.g. ["⌘", "K"]. */
  shortcut?: string[];
  side?: 'top' | 'right' | 'bottom' | 'left';
  /** The control it describes. It must accept a ref and props (a button or link). */
  children: ReactElement;
};

/**
 * Glass tooltip: dark glass in light mode, white glass in dark mode. Slides
 * 4px away from its trigger as it fades. Hidden below 720px, where there is
 * no hover.
 */
export function Tooltip({ content, shortcut, side = 'bottom', children }: TooltipProps) {
  return (
    <Primitive.Root>
      <Primitive.Trigger render={children} />
      <Primitive.Portal>
        <Primitive.Positioner side={side} sideOffset={8} className="z-50">
          <Primitive.Popup
            className={cn(
              'hidden max-w-[220px] items-center rounded-lg bg-glass-tooltip px-2 py-1.5 type-caption-bold whitespace-pre-line text-glass-text-on-tooltip shadow-glass backdrop-blur-glass select-none min-720:flex',
              'transition-[opacity,translate] duration-100 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0',
              'data-[side=bottom]:data-starting-style:-translate-y-1 data-[side=bottom]:data-ending-style:-translate-y-1',
              'data-[side=top]:data-starting-style:translate-y-1 data-[side=top]:data-ending-style:translate-y-1',
            )}
          >
            {content}
            {shortcut && (
              <kbd className="flex gap-x-1 ps-2">
                {shortcut.map((key) => (
                  <kbd
                    key={key}
                    className="flex min-w-5 items-center justify-center rounded-sm bg-glass-tooltip-shortcut px-1 py-0.5 font-sans type-caption-bold"
                  >
                    {key}
                  </kbd>
                ))}
              </kbd>
            )}
          </Primitive.Popup>
        </Primitive.Positioner>
      </Primitive.Portal>
    </Primitive.Root>
  );
}
