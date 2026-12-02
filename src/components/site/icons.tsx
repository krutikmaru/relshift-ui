import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

/**
 * Site icon set on a 20px grid: 2px strokes (1.8 for search and outlines),
 * square ends, `currentColor`. Hidden from assistive tech, so label the
 * control that holds them. Registry components use lucide-react instead, at
 * `size={20} strokeWidth={2} absoluteStrokeWidth` for the same weight.
 */
function Icon({ children, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      width={20}
      height={20}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
      {...props}
    >
      {children}
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <Icon strokeWidth={1.8} {...props}>
      <circle cx="9.2" cy="9" r="6.1" />
      <path d="M13.5 13.3 17.4 17.2" strokeLinecap="square" />
    </Icon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m3.8 3.8 12.4 12.4m0-12.4L3.8 16.2" />
    </Icon>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m3.8 9.8 4.3 4.6 8.1-8.7" />
    </Icon>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m4.7 7.7 5.3 4.9 5.3-4.9" />
    </Icon>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 10h13M10.2 3.7 4.3 10l5.9 6.3" />
    </Icon>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M16 10H3M9.8 3.7l5.9 6.3-5.9 6.3" />
    </Icon>
  );
}

/** Opens somewhere else (another site, a raw file). */
export function ArrowUpRightIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5.5 14.5 14.3 5.7M6.6 5.2h8.2v8.2" />
    </Icon>
  );
}

/** Two bars: the phone menu. */
export function MenuIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2.5 6.5h15M2.5 13.5h15" />
    </Icon>
  );
}

/** Three square dots: "More". */
export function MoreIcon(props: IconProps) {
  return (
    <Icon fill="currentColor" stroke="none" {...props}>
      <path d="M3.2 8.6h2.8v2.8H3.2zM8.6 8.6h2.8v2.8H8.6zM14 8.6h2.8v2.8H14z" />
    </Icon>
  );
}

/** Half-filled circle: follow the system theme. */
export function ThemeSystemIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="10" cy="10" r="8" />
      <path d="M10 2v16" />
    </Icon>
  );
}

export function SunIcon(props: IconProps) {
  return (
    <Icon strokeLinecap="square" {...props}>
      <circle cx="10" cy="10" r="3.4" />
      <path d="M10 1.8v1.6M10 16.6v1.6M1.8 10h1.6M16.6 10h1.6M4.2 4.2l1.1 1.1M14.7 14.7l1.1 1.1M4.2 15.8l1.1-1.1M14.7 5.3l1.1-1.1" />
    </Icon>
  );
}

export function MoonIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M16.6 12.2A7 7 0 0 1 7.8 3.4a7 7 0 1 0 8.8 8.8Z" strokeLinejoin="round" />
    </Icon>
  );
}

/** Angle brackets: developer features. */
export function CodeIcon(props: IconProps) {
  return (
    <Icon strokeLinejoin="miter" {...props}>
      <path d="M6.4 4.6 2.2 10l4.2 5.4M13.6 4.6l4.2 5.4-4.2 5.4" />
    </Icon>
  );
}

/** Two overlapping sheets: copy. */
export function CopyIcon(props: IconProps) {
  return (
    <Icon strokeLinejoin="round" {...props}>
      <path d="M7 7h10v10H7z" />
      <path d="M13 4V3H3v10h1" />
    </Icon>
  );
}

/** A page with lines: docs and Markdown. */
export function DocumentIcon(props: IconProps) {
  return (
    <Icon strokeLinejoin="round" {...props}>
      <path d="M4 2.5h8l4 4v11H4z" />
      <path d="M7.5 10h5M7.5 13.5h5" />
    </Icon>
  );
}

/** Filled four-point star: highlights and "new". */
export function SparkleIcon(props: IconProps) {
  return (
    <Icon fill="currentColor" stroke="none" {...props}>
      <path d="M10 1.5c.6 4.4 2.6 6.9 7.5 8.5-4.9 1.6-6.9 4.1-7.5 8.5-.6-4.4-2.6-6.9-7.5-8.5 4.9-1.6 6.9-4.1 7.5-8.5Z" />
    </Icon>
  );
}

/** Info "i" in a circle: notes and callouts. */
export function InfoIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="10" cy="10" r="8" />
      <path d="M10 9v5" strokeLinecap="square" />
      <path d="M9 5.6h2v2H9z" fill="currentColor" stroke="none" />
    </Icon>
  );
}

/** Warning triangle: callouts that need attention. */
export function WarningIcon(props: IconProps) {
  return (
    <Icon strokeLinejoin="round" {...props}>
      <path d="M10 2.6 18.2 17H1.8L10 2.6Z" />
      <path d="M10 8v4" strokeLinecap="square" />
      <path d="M9 13.6h2v2H9z" fill="currentColor" stroke="none" />
    </Icon>
  );
}

/** GitHub mark, filled. */
export function GitHubIcon(props: IconProps) {
  return (
    <Icon viewBox="0 0 24 24" fill="currentColor" stroke="none" {...props}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </Icon>
  );
}
