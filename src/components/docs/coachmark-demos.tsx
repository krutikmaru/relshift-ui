'use client';

import { useState } from 'react';
import { Button } from '@/registry/ui/button';
import { Coachmark } from '@/registry/ui/coachmark';
import { SegmentedControl, SegmentedControlItem } from '@/registry/ui/segmented-control';

/** Live examples for the Coachmark page. The code shown beside each is in the MDX. */

/** The hint by a platform switch. Dismissing it shows a button to bring it back, so it can be tried again. */
export function CoachmarkDemo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="flex min-h-36 flex-col items-center justify-start gap-y-6">
      <SegmentedControl defaultValue="ios" aria-label="Platform">
        <SegmentedControlItem value="ios">iOS</SegmentedControlItem>
        <Coachmark content="Switch to Web apps here" open={open} onOpenChange={setOpen}>
          <SegmentedControlItem value="web">Web</SegmentedControlItem>
        </Coachmark>
      </SegmentedControl>
      {!open && (
        <Button variant="tertiary" onClick={() => setOpen(true)}>
          Show again
        </Button>
      )}
    </div>
  );
}

const sides = ['top', 'right', 'bottom', 'left'] as const;

/** Clicking the button moves the coachmark to the next side and brings it back if it was dismissed. */
export function CoachmarkSidesDemo() {
  const [side, setSide] = useState<(typeof sides)[number]>('right');
  const [open, setOpen] = useState(true);
  return (
    <div className="flex min-h-48 items-center justify-center">
      <Coachmark content={`On the ${side}`} side={side} open={open} onOpenChange={setOpen}>
        <Button
          variant="secondary"
          onClick={() => {
            setSide(sides[(sides.indexOf(side) + 1) % sides.length]);
            setOpen(true);
          }}
        >
          Next side
        </Button>
      </Coachmark>
    </div>
  );
}
