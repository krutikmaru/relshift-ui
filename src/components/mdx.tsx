import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { BadgeDemo } from '@/components/docs/badge-demos';
import { Callout } from '@/components/docs/callout';
import { Card, Cards } from '@/components/docs/cards';
import { CoachmarkDemo, CoachmarkSidesDemo } from '@/components/docs/coachmark-demos';
import { IconButtonColorDemo, IconButtonDemo } from '@/components/docs/icon-button-demos';
import {
  SegmentedControlGlassDemo,
  SegmentedControlIconsDemo,
  SegmentedControlPhoneIconsDemo,
  SegmentedNavDemo,
} from '@/components/docs/segmented-control-demos';
import { ColorSwatches, RadiusScale, TypeSpecimen } from '@/components/docs/tokens';
import { Preview } from '@/components/preview';
import { Avatar } from '@/registry/ui/avatar';
import { Badge } from '@/registry/ui/badge';
import { Button } from '@/registry/ui/button';
import { Kbd } from '@/registry/ui/kbd';
import { SegmentedControl, SegmentedControlItem } from '@/registry/ui/segmented-control';
import { Spinner } from '@/registry/ui/spinner';
import { Switch } from '@/registry/ui/switch';
import { Tag } from '@/registry/ui/tag';
import { Tooltip } from '@/registry/ui/tooltip';

// Registry components are passed in here instead of being imported inside MDX
// files: imported names get minified in the Markdown that agents read.
export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Callout,
    Card,
    Cards,
    Preview,
    ColorSwatches,
    TypeSpecimen,
    RadiusScale,
    Avatar,
    Badge,
    BadgeDemo,
    Button,
    CoachmarkDemo,
    CoachmarkSidesDemo,
    IconButtonDemo,
    IconButtonColorDemo,
    Kbd,
    SegmentedControl,
    SegmentedControlItem,
    SegmentedControlIconsDemo,
    SegmentedControlPhoneIconsDemo,
    SegmentedControlGlassDemo,
    SegmentedNavDemo,
    Spinner,
    Switch,
    Tag,
    Tooltip,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
