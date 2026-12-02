'use client';

import { Globe, Monitor, Moon, Smartphone, Sun, SunMoon } from 'lucide-react';
import { useState } from 'react';
import { SegmentedControl, SegmentedControlItem, SegmentedNav, SegmentedNavItem } from '@/registry/ui/segmented-control';

/** Live examples for the Segmented Control page. The code shown beside each is in the MDX. */

export function SegmentedControlIconsDemo() {
  return (
    <>
      <SegmentedControl size="icon-medium" defaultValue="system" aria-label="Theme">
        <SegmentedControlItem value="light" aria-label="Light">
          <Sun size={20} absoluteStrokeWidth />
        </SegmentedControlItem>
        <SegmentedControlItem value="dark" aria-label="Dark">
          <Moon size={20} absoluteStrokeWidth />
        </SegmentedControlItem>
        <SegmentedControlItem value="system" aria-label="System">
          <SunMoon size={20} absoluteStrokeWidth />
        </SegmentedControlItem>
      </SegmentedControl>
      <SegmentedControl defaultValue="mobile" aria-label="Platform">
        <SegmentedControlItem value="mobile">
          <Smartphone size={16} absoluteStrokeWidth />
          Mobile
        </SegmentedControlItem>
        <SegmentedControlItem value="web">
          <Monitor size={16} absoluteStrokeWidth />
          Web
        </SegmentedControlItem>
      </SegmentedControl>
    </>
  );
}

export function SegmentedControlPhoneIconsDemo() {
  return (
    <SegmentedControl defaultValue="mobile" aria-label="Platform">
      <SegmentedControlItem value="mobile" aria-label="Mobile">
        <Smartphone size={16} absoluteStrokeWidth className="min-720:hidden" />
        <span className="max-720:hidden">Mobile</span>
      </SegmentedControlItem>
      <SegmentedControlItem value="web" aria-label="Web">
        <Monitor size={16} absoluteStrokeWidth className="min-720:hidden" />
        <span className="max-720:hidden">Web</span>
      </SegmentedControlItem>
    </SegmentedControl>
  );
}

const glassPanel = 'flex items-center rounded-menu bg-glass-background-primary text-glass-text-primary shadow-glass backdrop-blur-glass';

export function SegmentedControlGlassDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className={`${glassPanel} h-14 w-60 justify-between px-[18px]`}>
        <span className="type-body-bold">Theme</span>
        <SegmentedControl variant="glass" size="icon-medium" defaultValue="system" aria-label="Theme">
          <SegmentedControlItem value="light" aria-label="Light">
            <Sun size={20} absoluteStrokeWidth />
          </SegmentedControlItem>
          <SegmentedControlItem value="dark" aria-label="Dark">
            <Moon size={20} absoluteStrokeWidth />
          </SegmentedControlItem>
          <SegmentedControlItem value="system" aria-label="System">
            <SunMoon size={20} absoluteStrokeWidth />
          </SegmentedControlItem>
        </SegmentedControl>
      </div>
      <div className={`${glassPanel} h-14 w-80 justify-between ps-5 pe-3`}>
        <span className="type-body text-glass-text-tertiary">Search…</span>
        <SegmentedControl variant="ghost" size="icon-medium" defaultValue="mobile" aria-label="Platform">
          <SegmentedControlItem value="mobile" aria-label="Mobile">
            <Smartphone size={20} absoluteStrokeWidth />
          </SegmentedControlItem>
          <SegmentedControlItem value="web" aria-label="Web">
            <Monitor size={20} absoluteStrokeWidth />
          </SegmentedControlItem>
          <SegmentedControlItem value="sites" aria-label="Sites">
            <Globe size={20} absoluteStrokeWidth />
          </SegmentedControlItem>
        </SegmentedControl>
      </div>
    </div>
  );
}

const platforms = [
  { value: 'mobile', label: 'Mobile' },
  { value: 'web', label: 'Web' },
  { value: 'sites', label: 'Sites' },
];

/** The links are kept on this page, so the pill can be tried without navigating. */
export function SegmentedNavDemo() {
  const [current, setCurrent] = useState('mobile');
  return (
    <SegmentedNav aria-label="Platform" size="responsive">
      {platforms.map((platform) => (
        <SegmentedNavItem
          key={platform.value}
          href={`#${platform.value}`}
          active={current === platform.value}
          onClick={(event) => {
            event.preventDefault();
            setCurrent(platform.value);
          }}
        >
          {platform.label}
        </SegmentedNavItem>
      ))}
    </SegmentedNav>
  );
}
