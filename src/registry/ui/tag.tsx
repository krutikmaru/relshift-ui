import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import type * as React from "react"

/**
 * Small solid or outlined label for plain surfaces: "PRO", "Popular", "Soon",
 * "BETA", "Save 33%". Needs the Relshift theme (colour tokens and `type-*`
 * utilities). For labels over imagery use Badge.
 */
const tagStyles = cva("inline-flex shrink-0 items-center justify-center type-caption-bold whitespace-nowrap", {
  variants: {
    shape: {
      /** Fully round, 20px tall. */
      pill: "rounded-full px-2 py-0.5",
      /** 8px corners, 24px tall. */
      label: "rounded-lg px-2 py-1",
    },
    tone: {
      /** Black in light mode, white in dark mode. */
      inverse: "bg-background-inverse text-text-inverse selection:bg-selection-inverse",
      /** Grey tint. */
      tertiary: "bg-background-tertiary text-text-primary",
      /** A 1.5px outline in the text colour. */
      outline: "text-text-primary outline-[1.5px] -outline-offset-[1.5px] outline-border-primary outline-solid",
      /** Blue. */
      brand: "bg-background-brand text-text-on-brand selection:bg-selection-on-brand",
    },
  },
  defaultVariants: { shape: "pill", tone: "inverse" },
})

type TagProps = React.ComponentProps<"span"> & VariantProps<typeof tagStyles>

function Tag({ shape, tone, className, ...props }: TagProps) {
  return <span data-slot="tag" className={cn(tagStyles({ shape, tone }), className)} {...props} />
}

export { Tag, tagStyles }
export type { TagProps }
