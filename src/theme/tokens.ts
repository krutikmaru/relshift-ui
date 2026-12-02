/**
 * Relshift UI design tokens. This file is the only place they are defined.
 *
 * `pnpm theme:build` (scripts/build-theme.ts) turns it into:
 *   - src/app/theme.css, which this site imports;
 *   - the `theme` item in registry.json, which `shadcn add` writes into a
 *     user's CSS.
 * Edit here, then run it. `pnpm build` runs it first, so the two never drift.
 *
 * Colours are measured from the reference app, light and dark. Type sizes and
 * line heights are the reference's; weights and tracking are retuned for
 * Inter, which runs wider and inks heavier than the reference face (Saans,
 * 456 / 600 / 652 weights, +0.2px tracking).
 */

/* ------------------------------------------------------------------ */
/* Primitives                                                           */
/* ------------------------------------------------------------------ */

/** HSL channels for each step. Components use the semantic tokens below, never these. */
export const palette = {
  neutral: { 0: '0 0% 100%', 5: '0 0% 96%', 10: '0 0% 93%', 20: '0 0% 86%', 30: '0 0% 76%', 40: '0 0% 68%', 50: '0 0% 53%', 60: '0 0% 44%', 70: '0 0% 36%', 80: '0 0% 25%', 90: '0 0% 15%', 95: '0 0% 12%', 100: '0 0% 8%' },
  red: { 5: '16 100% 96%', 10: '17 100% 92%', 20: '18 100% 85%', 30: '18 100% 74%', 40: '18 100% 65%', 50: '18 100% 52%', 60: '18 100% 44%', 70: '12 96% 41%', 80: '9 100% 34%', 90: '8 100% 21%', 95: '8 100% 17%' },
  yellow: { 5: '53 100% 88%', 10: '47 100% 83%', 20: '49 100% 66%', 30: '48 100% 50%', 40: '46 100% 46%', 50: '42 100% 39%', 60: '36 100% 33%', 70: '34 100% 27%', 80: '30 100% 20%', 90: '24 100% 12%', 95: '21 100% 10%' },
  green: { 5: '97 100% 94%', 10: '94 89% 82%', 20: '94 92% 72%', 30: '94 78% 61%', 40: '95 68% 52%', 50: '96 83% 41%', 60: '103 79% 35%', 70: '107 88% 26%', 80: '113 100% 18%', 90: '120 100% 13%', 95: '120 100% 9%' },
  blue: { 5: '205 100% 96%', 10: '206 100% 92%', 20: '206 100% 84%', 30: '206 100% 74%', 40: '206 100% 65%', 50: '208 100% 53%', 60: '212 100% 50%', 70: '216 100% 50%', 80: '222 100% 47%', 90: '226 100% 35%', 95: '227 100% 29%' },
  purple: { 5: '279 100% 97%', 10: '279 100% 94%', 20: '280 100% 87%', 30: '280 100% 79%', 40: '280 97% 72%', 50: '280 62% 56%', 60: '280 56% 49%', 70: '275 69% 49%', 80: '275 81% 41%', 90: '275 100% 30%', 95: '275 100% 24%' },
} as const;

type Ramp = keyof typeof palette;
type Step<R extends Ramp> = keyof (typeof palette)[R];

const c = <R extends Ramp>(ramp: R, step: Step<R>) => `hsl(${palette[ramp][step]})`;
const n = (step: Step<'neutral'>) => c('neutral', step);
const red = (step: Step<'red'>) => c('red', step);
const yellow = (step: Step<'yellow'>) => c('yellow', step);
const green = (step: Step<'green'>) => c('green', step);
const blue = (step: Step<'blue'>) => c('blue', step);

/**
 * Translucent overlays. "Black" tints are 25% grey up to 24% opacity and 15%
 * grey from 32% up, so light tints stay neutral and dense ones stay dark.
 */
const black = (alpha: number) => `hsl(0 0% ${alpha >= 32 ? 15 : 25}% / ${alpha}%)`;
const gray = (alpha: number) => `hsl(0 0% 93% / ${alpha}%)`;
const white = (alpha: number) => `hsl(0 0% 100% / ${alpha}%)`;

/* ------------------------------------------------------------------ */
/* Semantic colours                                                     */
/* ------------------------------------------------------------------ */

/** [light, dark]. Each becomes `--<name>` and the Tailwind colour `<name>` (`bg-background-primary`, `text-text-primary`). */
export const colors = {
  // Text
  'text-primary': [n(100), n(0)],
  'text-secondary': [n(60), n(40)],
  'text-tertiary': [n(50), n(50)],
  'text-inverse': [n(0), n(100)],
  'text-disabled': [n(40), n(60)],
  'text-on-disabled': [n(40), n(60)],
  'text-faded-tertiary': ['hsl(0 0% 0% / 47%)', 'hsl(0 0% 100% / 53%)'],
  'text-on-brand': [n(0), n(0)],
  /** Highlighted copy, such as a discount. */
  'text-accent': [blue(60), blue(60)],
  'text-link-primary': [blue(70), blue(50)],
  'text-link-primary-hover': [blue(60), blue(60)],
  'text-link-secondary': [n(100), n(0)],
  'text-link-secondary-hover': [n(90), n(10)],
  'text-positive': [green(70), green(40)],
  'text-on-positive': [n(0), n(100)],
  'text-warning': [yellow(70), yellow(40)],
  'text-on-warning': [n(0), n(100)],
  'text-negative': [red(70), red(40)],
  'text-on-negative-primary': [n(0), n(100)],
  'text-on-negative-secondary': [red(70), red(70)],

  // Backgrounds
  'background-primary': [n(0), n(100)],
  'background-primary-hover': [black(6), white(6)],
  'background-secondary': [black(6), white(6)],
  'background-secondary-hover': [black(10), white(10)],
  'background-tertiary': [black(8), white(8)],
  'background-tertiary-hover': [black(12), white(12)],
  'background-quaternary': [black(16), white(16)],
  'background-inverse': [n(100), n(0)],
  'background-inverse-hover': [n(90), n(10)],
  'background-disabled': [black(8), white(8)],
  /** Modals and sheets. */
  'background-modal': [n(0), n(95)],
  /** Dims the page behind a modal or sheet. */
  'background-overlay': ['hsl(0 0% 0% / 60%)', 'hsl(0 0% 0% / 80%)'],
  /** Behind the search dialog: barely tinted in light mode, where a 4px blur does the work. */
  'background-backdrop': [white(1), 'hsl(0 0% 8% / 80%)'],
  /** Darkens imagery under a hovered cell. */
  'background-cell-overlay': ['hsl(0 0% 0% / 10%)', 'hsl(0 0% 0% / 10%)'],
  'background-brand': [blue(70), blue(70)],
  'background-brand-hover': [blue(80), blue(60)],
  'background-positive': [green(60), green(40)],
  'background-warning': [yellow(60), yellow(30)],
  'background-negative-primary': [red(60), red(50)],
  'background-negative-primary-hover': [red(70), red(60)],
  'background-negative-secondary': [red(10), red(10)],
  'background-negative-secondary-hover': [red(20), red(20)],
  'background-negative-ghost': [white(0), white(0)],
  'background-negative-ghost-hover': [red(10), red(95)],

  // Lines
  divider: [black(6), white(6)],
  'border-primary': [n(100), n(0)],
  'border-primary-hover': [n(90), n(10)],
  'border-secondary': [black(8), white(8)],
  'border-secondary-hover': [black(16), white(16)],
  'border-tertiary': [black(16), white(16)],
  'border-tertiary-hover': [black(24), white(24)],
  'border-inverse': [n(0), n(100)],
  'border-brand': [blue(70), blue(70)],
  'border-disabled': [black(8), white(8)],
  'border-focus': [n(100), n(0)],
  'border-positive': [green(60), green(40)],
  'border-warning': [yellow(60), yellow(40)],
  'border-negative': [red(60), red(40)],

  /** Keyboard focus: a 4px ring, `focus-visible:ring-4 focus-visible:ring-focus-ring`. */
  'focus-ring': ['hsl(212 100% 50% / 50%)', 'hsl(212 100% 50% / 50%)'],
  /** Text selection: a dimmed tint of the text colour, so selected copy keeps its colour. */
  selection: ['hsl(0 0% 8% / 14%)', 'hsl(0 0% 100% / 20%)'],
  /** Selection on inverse surfaces (primary buttons, inverse tags). */
  'selection-inverse': ['hsl(0 0% 100% / 28%)', 'hsl(0 0% 8% / 16%)'],
  'selection-on-brand': [white(28), white(28)],

  // Coachmarks (onboarding hints that point at a control) are the one glass surface that
  // flips: dark glass in light mode, white glass in dark mode. Tooltips don't; they are plain glass.
  'glass-coachmark': [black(88), white(96)],
  'glass-text-on-coachmark': [n(0), n(100)],
} as const satisfies Record<string, readonly [string, string]>;

/**
 * Glass sits on imagery and floats over the page, so it is the same in both
 * themes: menus and the search dialog are dark glass even in light mode.
 */
export const glass = {
  'glass-text-primary': n(0),
  'glass-text-secondary': n(40),
  'glass-text-tertiary': n(50),
  'glass-text-inverse': n(100),
  'glass-text-disabled': gray(48),
  'glass-text-on-disabled': gray(64),
  'glass-text-negative': red(50),
  'glass-background-primary': black(88),
  'glass-background-primary-hover': gray(8),
  'glass-background-secondary': gray(8),
  'glass-background-secondary-hover': gray(16),
  'glass-background-tertiary': gray(16),
  'glass-background-tertiary-hover': gray(24),
  'glass-background-quaternary': gray(24),
  'glass-background-disabled': gray(8),
  'glass-background-inverse': white(96),
  'glass-background-inverse-hover': white(88),
  'glass-background-primary-inverse': black(48),
  'glass-background-primary-inverse-hover': black(64),
  /** Labels over imagery ("New", "Updated"). */
  'glass-badge': 'hsl(0 0% 45% / 56%)',
  /** Round buttons over imagery (save, more). */
  'glass-cell-button': 'hsl(0 0% 46% / 48%)',
  'glass-cell-button-hover': 'hsl(0 0% 46% / 56%)',
  'glass-divider': gray(8),
  /** Key caps for a shortcut inside a tooltip. */
  'glass-tooltip-shortcut': white(10),
  'glass-border-primary': gray(88),
  'glass-border-primary-hover': gray(100),
  'glass-border-secondary': gray(8),
  'glass-border-secondary-hover': gray(16),
  'glass-border-disabled': gray(8),
  'glass-selection': white(24),
} as const;

/**
 * The shadcn variables, mapped onto the tokens above, so shadcn components
 * and Fumadocs pick up the same look. Literal [light, dark] pairs, resolved
 * by the build, so a nested `.dark` element still gets the dark values.
 */
const pick = (name: keyof typeof colors) => colors[name];
export const shadcnColors = {
  background: pick('background-primary'),
  foreground: pick('text-primary'),
  card: [n(5), n(95)],
  'card-foreground': pick('text-primary'),
  popover: pick('background-modal'),
  'popover-foreground': pick('text-primary'),
  primary: pick('background-inverse'),
  'primary-foreground': pick('text-inverse'),
  secondary: pick('background-tertiary'),
  'secondary-foreground': pick('text-primary'),
  muted: pick('background-secondary'),
  'muted-foreground': pick('text-secondary'),
  accent: pick('background-primary-hover'),
  'accent-foreground': pick('text-primary'),
  destructive: pick('background-negative-primary'),
  border: pick('border-secondary'),
  input: pick('border-tertiary'),
  ring: [blue(60), blue(60)],
  'chart-1': [blue(60), blue(50)],
  'chart-2': [c('purple', 50), c('purple', 40)],
  'chart-3': [green(50), green(40)],
  'chart-4': [yellow(30), yellow(30)],
  'chart-5': [red(50), red(40)],
  sidebar: pick('background-primary'),
  'sidebar-foreground': pick('text-primary'),
  'sidebar-primary': pick('background-inverse'),
  'sidebar-primary-foreground': pick('text-inverse'),
  'sidebar-accent': pick('background-primary-hover'),
  'sidebar-accent-foreground': pick('text-primary'),
  'sidebar-border': pick('divider'),
  'sidebar-ring': [blue(60), blue(60)],
} as const satisfies Record<string, readonly [string, string]>;

/* ------------------------------------------------------------------ */
/* Effects                                                              */
/* ------------------------------------------------------------------ */

/** [light, dark] shadows; Tailwind `shadow-<name>`. */
export const themedShadows = {
  /** Dropdowns on plain surfaces. */
  dropdown: ['0 8px 24px #0000001f', '0 8px 24px #0000007a'],
  /** Hairline inside images and logos, so light ones keep an edge. */
  'image-inset': ['inset 0 0 0 0.5px #0000001a', 'inset 0 0 0 0.5px #ffffff29'],
  'logo-inset': ['inset 0 0 0 0.5px #0000001a', 'inset 0 0 0 0.5px #ffffff29'],
} as const satisfies Record<string, readonly [string, string]>;

export const shadows = {
  /** Every glass surface: menus, tooltips, toasts, the search dialog. */
  glass: '0 12px 80px #00000029',
  /** The pill under a segmented control's chosen option. */
  pill: '0 1px 2px 0 #0000000a',
} as const;

export const blur = {
  /** Behind every glass surface. */
  glass: '24px',
  /** The page behind the search dialog. */
  backdrop: '4px',
} as const;

/**
 * Corner radii, in px. They pin Tailwind's own scale, which shadcn projects
 * otherwise derive from `--radius`, so every component gets these exact
 * corners in any project.
 */
export const radius = {
  xs: 2,
  sm: 4,
  md: 6,
  /** Tooltips, label tags, badges. */
  lg: 8,
  /** Medium fields, menu rows, coachmarks. */
  xl: 12,
  /** Large fields, toasts on phones, sheets. */
  '2xl': 16,
  /** Modals, the search dialog, cards. */
  '3xl': 24,
  '4xl': 32,
  /** Menus. */
  menu: 20,
  /** Feature and pricing cards. */
  card: 24,
  /** Gallery cells and previews. */
  cell: 28,
} as const;

/** shadcn's base radius; its own scale is pinned above. */
export const baseRadius = '12px';

export const easing = {
  /** iOS sheet curve: modals rise from the bottom on phones with it. */
  sheet: 'cubic-bezier(0.32, 0.72, 0, 1)',
  /** Gentle colour changes on large text links. */
  soft: 'cubic-bezier(0.25, 0.1, 0.35, 1)',
} as const;

/**
 * Breakpoints in rem so they sort with Tailwind's defaults, which stay. Used
 * as `min-720:`, `max-720:` and so on.
 */
export const breakpoints = { 720: '45rem', 840: '52.5rem', 1024: '64rem', 1280: '80rem', 1536: '96rem' } as const;

/* ------------------------------------------------------------------ */
/* Typography                                                           */
/* ------------------------------------------------------------------ */

export type TypeStyle = { size: number; leading: number; tracking: number; weight: number };

/**
 * Type scale; each style is a `type-<name>` utility setting size, line height,
 * tracking and weight together. They are `type-*`, not `text-*`, because
 * class merging would read `text-body` as a colour and drop it next to
 * `text-text-primary`.
 */
export const typography = {
  caption: { size: 12, leading: 16, tracking: -0.25, weight: 430 },
  'caption-bold': { size: 12, leading: 16, tracking: -0.25, weight: 560 },
  compact: { size: 14, leading: 20, tracking: -0.3, weight: 430 },
  'compact-bold': { size: 14, leading: 20, tracking: -0.3, weight: 560 },
  body: { size: 16, leading: 22, tracking: -0.3, weight: 430 },
  'body-bold': { size: 16, leading: 22, tracking: -0.3, weight: 560 },
  feature: { size: 20, leading: 26, tracking: -0.5, weight: 440 },
  'feature-bold': { size: 20, leading: 26, tracking: -0.5, weight: 560 },
  'title-3': { size: 24, leading: 30, tracking: -0.5, weight: 652 },
  'title-2': { size: 32, leading: 36, tracking: -0.25, weight: 652 },
  'title-1': { size: 44, leading: 48, tracking: -0.75, weight: 652 },
  spotlight: { size: 60, leading: 60, tracking: -1, weight: 652 },
  showcase: { size: 80, leading: 80, tracking: -1.2, weight: 652 },
} as const satisfies Record<string, TypeStyle>;

type TypeName = keyof typeof typography;

/**
 * Marketing styles that step up with the viewport: [phone, 768px, 1200px].
 * `type-hero` is a page's one big headline.
 */
export const responsiveTypography = {
  hero: ['title-1', 'spotlight', 'showcase'],
  'section-title': ['title-2', 'title-1', 'title-1'],
  'cta-title': ['title-2', 'title-1', 'spotlight'],
  'card-title': ['feature-bold', 'title-3', 'title-3'],
} as const satisfies Record<string, readonly [TypeName, TypeName, TypeName]>;

export const responsiveSteps = ['48rem', '75rem'] as const;

export const fonts = {
  /** Inter (variable). `--font-inter` is the next/font variable when there is one. */
  sans: 'var(--font-inter, "Inter"), ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  /** ss07: square dots on i, j and punctuation. */
  sansFeatures: '"ss07"',
} as const;
