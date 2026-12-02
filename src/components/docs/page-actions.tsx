'use client';

import { useState } from 'react';
import { ArrowUpRightIcon, CheckIcon, CopyIcon } from '@/components/site/icons';
import { Button, buttonVariants } from '@/registry/ui/button';

/** Puts the page's Markdown on the clipboard (Safari needs the write to start inside the click). */
async function copyMarkdown(url: string) {
  const text = fetch(url).then((response) => response.text());
  if (typeof ClipboardItem !== 'undefined' && navigator.clipboard.write) {
    const blob = text.then((value) => new Blob([value], { type: 'text/plain' }));
    await navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })]);
  } else {
    await navigator.clipboard.writeText(await text);
  }
}

/** Copy the page as Markdown, or open the Markdown, for pasting into an agent. */
export function PageActions({ markdownUrl }: { markdownUrl: string }) {
  const [state, setState] = useState<'idle' | 'copying' | 'copied'>('idle');

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        variant="secondary"
        loading={state === 'copying'}
        onClick={async () => {
          setState('copying');
          try {
            await copyMarkdown(markdownUrl);
            setState('copied');
            setTimeout(() => setState('idle'), 2000);
          } catch {
            setState('idle');
          }
        }}
      >
        {state === 'copied' ? <CheckIcon /> : <CopyIcon />}
        {state === 'copied' ? 'Copied' : 'Copy page'}
      </Button>
      <a href={markdownUrl} target="_blank" rel="noreferrer" className={buttonVariants({ variant: 'tertiary' })}>
        View as Markdown
        <ArrowUpRightIcon />
      </a>
    </div>
  );
}
