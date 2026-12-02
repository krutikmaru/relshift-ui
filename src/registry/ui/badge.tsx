import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import type * as React from "react"

/**
 * Glass label for imagery and glass surfaces: "New" on a thumbnail, a lock on
 * a locked item. Needs the Relshift theme (`glass-badge`, `blur-glass` and the
 * `type-*` utilities). For labels on plain surfaces use Tag.
 */
const badgeStyles = cva(
  "inline-flex shrink-0 items-center justify-center gap-x-1 bg-glass-badge whitespace-nowrap text-glass-text-primary backdrop-blur-glass selection:bg-glass-selection [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      shape: {
        /** A short word, 24px tall with 8px corners. */
        label: "rounded-lg px-2 py-1 type-caption-bold [&_svg:not([class*='size-'])]:size-3",
        /** One 12px icon in a 24px circle. */
        icon: "size-6 rounded-full [&_svg:not([class*='size-'])]:size-3",
      },
    },
    defaultVariants: { shape: "label" },
  }
)

type BadgeProps = React.ComponentProps<"span"> & VariantProps<typeof badgeStyles>

function Badge({ shape, className, ...props }: BadgeProps) {
  return <span data-slot="badge" className={cn(badgeStyles({ shape }), className)} {...props} />
}

export { Badge, badgeStyles }
export type { BadgeProps }
