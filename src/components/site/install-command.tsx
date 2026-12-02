'use client';

import { useState } from 'react';
import { CheckIcon, CopyIcon } from '@/components/site/icons';
import { Tooltip } from '@/components/site/tooltip';
import { cn } from '@/lib/utils';

/** A shell command on a grey pill, with a copy button at the end. */
export function InstallCommand({ command, className }: { command: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div
      className={cn(
        'flex h-12 max-w-full items-center gap-x-3 rounded-full bg-background-tertiary ps-5 pe-1.5 text-text-primary',
        className,
      )}
    >
      <code className="min-w-0 truncate font-mono text-[14px] leading-5">
        <span className="text-text-tertiary select-none">$ </span>
        {command}
      </code>
      <Tooltip content={copied ? 'Copied' : 'Copy'} side="top">
        <button
          type="button"
          aria-label="Copy command"
          onClick={async () => {
            await navigator.clipboard.writeText(command);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          }}
          className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-text-secondary transition-colors ease-out outline-none hover:bg-background-primary-hover hover:text-text-primary focus-visible:ring-4 focus-visible:ring-focus-ring"
        >
          {copied ? <CheckIcon className="size-4" /> : <CopyIcon className="size-4" />}
        </button>
      </Tooltip>
    </div>
  );
}
