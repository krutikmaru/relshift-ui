'use client';

import { Menu } from '@base-ui/react/menu';
import { useTheme } from 'next-themes';
import { useSyncExternalStore, type ReactNode } from 'react';
import { MoonIcon, SunIcon, ThemeSystemIcon } from '@/components/site/icons';
import { cn } from '@/lib/utils';

type Theme = 'light' | 'dark' | 'system';

const options: { value: Theme; label: string; icon: ReactNode }[] = [
  { value: 'light', label: 'Light', icon: <SunIcon /> },
  { value: 'dark', label: 'Dark', icon: <MoonIcon /> },
  { value: 'system', label: 'System', icon: <ThemeSystemIcon /> },
];

/** Option size, gap and track padding in px; the pill is placed from these. */
const OPTION = 28;
const GAP = 2;
const PADDING = 4;

const noop = () => () => {};

/**
 * Light / Dark / System on a glass track, for the site menu. A pill slides
 * under the chosen option (200ms). Picking one keeps the menu open.
 */
export function ThemeSwitch() {
  const { theme = 'system', setTheme } = useTheme();
  // The saved theme is only known in the browser; render "system" until then.
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const value = (mounted ? theme : 'system') as Theme;
  const index = Math.max(0, options.findIndex((option) => option.value === value));

  return (
    <Menu.RadioGroup
      aria-label="Theme"
      value={value}
      onValueChange={(next) => setTheme(next as Theme)}
      className="relative isolate flex h-9 w-fit items-center gap-0.5 rounded-full bg-glass-background-secondary p-1"
    >
      {options.map((option) => (
        <Menu.RadioItem
          key={option.value}
          value={option.value}
          closeOnClick={false}
          aria-label={option.label}
          className={cn(
            'flex size-7 cursor-pointer items-center justify-center rounded-full p-1 outline-none transition-colors duration-200',
            'data-highlighted:ring-4 data-highlighted:ring-focus-ring [&_svg]:size-5',
            option.value === value ? 'text-glass-text-primary' : 'text-glass-text-tertiary hover:text-glass-text-secondary',
          )}
        >
          {option.icon}
        </Menu.RadioItem>
      ))}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-1 left-0 -z-10 rounded-full bg-glass-background-primary shadow-pill transition-[translate] duration-200 motion-reduce:transition-none"
        style={{ width: OPTION, translate: `${PADDING + index * (OPTION + GAP)}px` }}
      />
    </Menu.RadioGroup>
  );
}
