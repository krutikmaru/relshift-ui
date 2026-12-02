import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import type * as React from "react"

/**
 * Keyboard shortcut as key caps: `<Kbd keys={["⌘", "K"]} />`. Needs the
 * Relshift theme (colour tokens and `type-*` utilities). Each key is a 20px
 * wide cap with 4px corners in the caption style.
 */
const keyStyles = cva(
  "inline-flex min-w-5 items-center justify-center rounded-sm px-1 py-0.5 font-sans type-caption-bold",
  {
    variants: {
      variant: {
        /** Grey tint, for the page. */
        default: "bg-background-tertiary text-text-secondary",
        /** For menus, the search dialog and other glass surfaces. */
        glass: "bg-glass-background-secondary text-glass-text-secondary",
        /** Inside a tooltip, in the tooltip's white text. */
        tooltip: "bg-glass-tooltip-shortcut text-glass-text-primary",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

type KbdProps = Omit<React.ComponentProps<"kbd">, "children"> &
  VariantProps<typeof keyStyles> & {
    /** The keys in the order they are pressed, e.g. `["⌘", "K"]`. */
    keys: string[]
  }

function Kbd({ keys, variant, className, ...props }: KbdProps) {
  return (
    <kbd data-slot="kbd" className={cn("inline-flex items-center gap-x-1", className)} {...props}>
      {keys.map((key, index) => (
        <kbd key={`${index}-${key}`} className={keyStyles({ variant })}>
          {key}
        </kbd>
      ))}
    </kbd>
  )
}

export { Kbd }
export type { KbdProps }
