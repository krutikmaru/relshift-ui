import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRightIcon, CodeIcon, DocumentIcon, MoonIcon, SparkleIcon } from '@/components/site/icons';
import { InstallCommand } from '@/components/site/install-command';
import { Button, buttonVariants } from '@/registry/ui/button';
import { appDescription } from '@/lib/shared';
import { cn } from '@/lib/utils';

const themeCommand = 'pnpm dlx shadcn@latest add http://localhost:3000/r/theme.json';
const buttonCommand = 'pnpm dlx shadcn@latest add http://localhost:3000/r/button.json';

export default function HomePage() {
  return (
    <main id="main" className="flex grow flex-col">
      <Hero />
      <Gallery />
      <Features />
      <FinalCta />
    </main>
  );
}

function Hero() {
  return (
    <section className="px-container mx-auto flex w-full max-w-(--max-page-width) flex-col items-center pt-(--mk-hero-top) text-center">
      <h1 className="max-w-[13ch] type-hero text-balance text-text-primary">Components, finished to the pixel.</h1>
      <p className="mt-(--mk-hero-heading) max-w-[34rem] type-feature text-balance text-text-secondary">{appDescription}</p>
      <div className="mt-(--mk-cta-row) flex flex-wrap justify-center gap-2">
        <Link href="/docs/components/button" className={buttonVariants({ size: 'large' })}>
          Browse components
        </Link>
        <Link href="/docs/installation" className={buttonVariants({ size: 'large', variant: 'secondary' })}>
          Installation
          <ArrowRightIcon />
        </Link>
      </div>
    </section>
  );
}

type CellProps = {
  name: string;
  tagline: string;
  href: string;
  icon: ReactNode;
  badge?: string;
  children: ReactNode;
};

/**
 * Gallery cell: a 1.22:1 tile with 28px corners that darkens on hover, then an
 * icon tile, name and tagline. The whole cell is one link; the live example
 * inside is decoration.
 */
function Cell({ name, tagline, href, icon, badge, children }: CellProps) {
  return (
    <li className="group/cell relative flex flex-col gap-y-4">
      <Link
        href={href}
        aria-label={name}
        className="absolute inset-0 z-10 rounded-cell outline-none focus-visible:ring-4 focus-visible:ring-focus-ring"
      />
      <div
        aria-hidden
        inert
        className="relative flex aspect-[1.22] items-center justify-center overflow-hidden rounded-cell bg-background-secondary p-8 transition-colors duration-300 ease-out group-hover/cell:bg-background-tertiary"
      >
        {badge && (
          <span className="absolute top-4 left-4 rounded-lg bg-glass-badge px-2 py-1 type-caption-bold text-glass-text-primary backdrop-blur-glass">
            {badge}
          </span>
        )}
        {children}
      </div>
      <div className="flex items-center gap-x-2">
        <span className="relative flex size-10 shrink-0 items-center justify-center rounded-[30%] bg-background-secondary text-text-primary after:absolute after:inset-0 after:rounded-[30%] after:shadow-logo-inset">
          {icon}
        </span>
        <div className="flex min-w-0 flex-col">
          <h3 className="truncate type-body-bold text-text-primary">{name}</h3>
          <p className="truncate type-compact text-text-secondary">{tagline}</p>
        </div>
      </div>
    </li>
  );
}

const swatches = ['bg-background-inverse', 'bg-background-tertiary', 'bg-background-brand', 'bg-background-positive', 'bg-background-warning', 'bg-background-negative-primary'];

function Gallery() {
  return (
    <section aria-labelledby="gallery-title" className="px-container mx-auto w-full max-w-(--max-page-width) pt-(--mk-section)">
      <h2 id="gallery-title" className="sr-only">
        Components and tokens
      </h2>
      <ul className="grid grid-cols-1 gap-x-5 gap-y-10 min-720:grid-cols-2 min-1280:grid-cols-3">
        <Cell name="Button" tagline="Five variants on one pill" href="/docs/components/button" icon={<SparkleIcon />} badge="New">
          <div className="flex flex-col items-center gap-3">
            <Button size="large">Get started</Button>
            <div className="flex gap-2">
              <Button variant="secondary">Secondary</Button>
              <Button variant="tertiary">Tertiary</Button>
            </div>
          </div>
        </Cell>
        <Cell name="Loading" tagline="Keeps its width while it works" href="/docs/components/button#loading" icon={<SparkleIcon />}>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button size="large" loading>
              Saving changes
            </Button>
            <Button size="large" variant="tertiary" loading>
              Upload
            </Button>
          </div>
        </Cell>
        <Cell name="Theme" tagline="Light and dark from one set of tokens" href="/docs/theming" icon={<MoonIcon />}>
          <div className="grid grid-cols-3 gap-3">
            {swatches.map((swatch) => (
              <span key={swatch} className={cn('size-14 rounded-2xl inset-ring inset-ring-border-secondary', swatch)} />
            ))}
          </div>
        </Cell>
        <Cell name="Type scale" tagline="Thirteen styles, set in Inter" href="/docs/theming#typography" icon={<DocumentIcon />}>
          <div className="flex flex-col items-center gap-y-1">
            <span className="type-showcase text-text-primary">Aa</span>
            <span className="type-compact text-text-secondary">caption → showcase</span>
          </div>
        </Cell>
        <Cell name="Glass" tagline="Menus and tooltips on dark glass" href="/docs/theming#glass" icon={<SparkleIcon />}>
          <div className="w-52 rounded-menu bg-glass-background-primary p-2 text-start text-glass-text-primary shadow-glass backdrop-blur-glass">
            {['Settings', 'Changelog', 'Log out'].map((item, i) => (
              <span key={item} className={cn('flex h-9 items-center rounded-xl px-2.5 type-body-bold', i === 0 && 'bg-glass-background-primary-hover')}>
                {item}
              </span>
            ))}
          </div>
        </Cell>
        <Cell name="Agent ready" tagline="Markdown docs, llms.txt and MCP" href="/docs/ai-mcp" icon={<CodeIcon />}>
          <code className="rounded-2xl bg-background-primary px-4 py-3 font-mono text-[13px] leading-5 text-text-secondary shadow-dropdown">
            <span className="text-text-primary">GET</span> /docs/components/button.md
          </code>
        </Cell>
      </ul>
    </section>
  );
}

const features = [
  {
    title: 'Yours to change',
    body: 'Components are copied into your project as source by the shadcn CLI. No package to upgrade, nothing hidden.',
  },
  {
    title: 'One theme',
    body: 'Colour, type, radius, shadow, blur and motion come from one set of tokens, tuned for light and dark.',
  },
  {
    title: 'Built for agents',
    body: 'Every page is also Markdown, llms.txt lists them all, and the shadcn MCP server installs components for you.',
  },
];

function Features() {
  return (
    <section className="px-container mx-auto flex w-full max-w-(--max-page-width) flex-col items-center py-(--mk-section) text-center">
      <h2 className="max-w-[18ch] type-section-title text-balance text-text-primary">Built for you and your coding agent.</h2>
      <p className="mt-4 max-w-[30rem] type-body text-text-secondary">
        Install a component with one command, or ask your agent to. Either way the code lands in your repository.
      </p>
      <ul className="mt-(--mk-section-content) grid w-full max-w-[1044px] grid-cols-1 gap-5 text-start min-1024:grid-cols-3">
        {features.map((feature) => (
          <li key={feature.title} className="flex flex-col gap-y-2 rounded-card bg-background-secondary px-6 pt-6 pb-8">
            <h3 className="type-card-title text-text-primary">{feature.title}</h3>
            <p className="type-body text-text-secondary">{feature.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="px-container mx-auto flex w-full max-w-(--max-page-width) flex-col items-center pt-(--mk-section) pb-(--mk-final-cta) text-center">
      <h2 className="max-w-[16ch] type-cta-title text-balance text-text-primary">Start with the theme.</h2>
      <p className="mt-4 max-w-[32rem] type-body text-text-secondary">
        Add the tokens once, then any component. Each one pulls the theme in by itself.
      </p>
      <div className="mt-10 flex w-full max-w-[640px] flex-col items-stretch gap-2">
        <InstallCommand command={themeCommand} />
        <InstallCommand command={buttonCommand} />
      </div>
    </section>
  );
}
