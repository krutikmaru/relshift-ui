import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { Callout } from '@/components/docs/callout';
import { Card, Cards } from '@/components/docs/cards';
import {
  SegmentedControlGlassDemo,
  SegmentedControlIconsDemo,
  SegmentedControlPhoneIconsDemo,
  SegmentedNavDemo,
} from '@/components/docs/segmented-control-demos';
import { ColorSwatches, RadiusScale, TypeSpecimen } from '@/components/docs/tokens';
import { Preview } from '@/components/preview';
import { Button } from '@/registry/ui/button';
import { SegmentedControl, SegmentedControlItem } from '@/registry/ui/segmented-control';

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
    Button,
    SegmentedControl,
    SegmentedControlItem,
    SegmentedControlIconsDemo,
    SegmentedControlPhoneIconsDemo,
    SegmentedControlGlassDemo,
    SegmentedNavDemo,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
