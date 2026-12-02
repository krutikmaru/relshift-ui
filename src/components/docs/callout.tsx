import type { ReactNode } from 'react';
import { CheckIcon, InfoIcon, WarningIcon } from '@/components/site/icons';
import { cn } from '@/lib/utils';

const tones = {
  info: { icon: InfoIcon, color: 'text-text-secondary' },
  warn: { icon: WarningIcon, color: 'text-text-warning' },
  warning: { icon: WarningIcon, color: 'text-text-warning' },
  error: { icon: WarningIcon, color: 'text-text-negative' },
  success: { icon: CheckIcon, color: 'text-text-positive' },
} as const;

/** A note in the docs: a tinted 16px-corner panel with an icon, a bold title and grey body text. */
export function Callout({
  type = 'info',
  title,
  children,
}: {
  type?: keyof typeof tones;
  title?: ReactNode;
  children?: ReactNode;
}) {
  const { icon: Icon, color } = tones[type] ?? tones.info;
  return (
    <div role="note" className="not-prose my-6 flex gap-x-3 rounded-2xl bg-background-secondary p-4">
      <Icon className={cn('mt-px shrink-0', color)} />
      <div className="flex min-w-0 flex-col gap-y-1 type-body text-text-secondary [&_a]:text-text-primary [&_a]:underline [&_a]:underline-offset-2 [&_code]:rounded-md [&_code]:bg-background-tertiary [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.875em] [&_code]:text-text-primary">
        {title && <p className="type-body-bold text-text-primary">{title}</p>}
        <div>{children}</div>
      </div>
    </div>
  );
}
