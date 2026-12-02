import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

/**
 * Pill button. Needs the Relshift theme (colour tokens and `type-*` utilities).
 * Disabled buttons turn grey rather than fading. Hover and press share one
 * colour, and keyboard focus is a 4px ring.
 */
const buttonStyles = cva(
  [
    "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full whitespace-nowrap transition-colors ease-out outline-none select-none",
    "focus-visible:ring-4 focus-visible:ring-focus-ring",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
    // Disabled: grey. A loading button is disabled too, but keeps its colours.
    "disabled:cursor-not-allowed disabled:bg-background-disabled disabled:text-text-disabled disabled:inset-ring-0",
    "data-disabled:not-data-loading:cursor-not-allowed data-disabled:not-data-loading:bg-background-disabled data-disabled:not-data-loading:text-text-disabled data-disabled:not-data-loading:inset-ring-0",
    "data-loading:cursor-progress",
  ],
  {
    variants: {
      variant: {
        /** Solid black (white in dark mode). The main action on a surface. */
        primary:
          "bg-background-inverse text-text-inverse selection:bg-selection-inverse hover:bg-background-inverse-hover active:bg-background-inverse-hover",
        /** Grey tint. */
        secondary:
          "bg-background-tertiary text-text-primary hover:bg-background-tertiary-hover active:bg-background-tertiary-hover",
        /** Outlined with a 1px inset hairline. */
        tertiary:
          "bg-transparent text-text-primary inset-ring inset-ring-border-tertiary hover:bg-background-primary-hover hover:inset-ring-border-tertiary-hover active:bg-background-primary-hover",
        /** No fill until hovered. */
        ghost: "bg-transparent text-text-primary hover:bg-background-primary-hover active:bg-background-primary-hover",
        /** Outlined with a red label: confirms something that can't be undone. A red spinner would read as an error, so it spins in the text colour. */
        destructive:
          "bg-transparent text-text-negative inset-ring inset-ring-border-tertiary hover:bg-background-primary-hover hover:inset-ring-border-tertiary-hover active:bg-background-primary-hover data-loading:text-text-primary",
      },
      size: {
        /** 36px, 14px label, 16px icons. */
        medium: "h-9 px-3 type-compact-bold [&_svg:not([class*='size-'])]:size-4",
        /** 44px, 16px label, 20px icons. */
        large: "h-11 px-4 type-body-bold [&_svg:not([class*='size-'])]:size-5",
        /** 36px circle for a 20px icon. */
        "icon-medium": "size-9 [&_svg:not([class*='size-'])]:size-5",
        /** 44px circle for a 20px icon. */
        "icon-large": "size-11 [&_svg:not([class*='size-'])]:size-5",
      },
    },
    defaultVariants: { variant: "primary", size: "medium" },
  }
)

/**
 * Button classes for any element, such as a link. The result is merged, so a
 * `className` passed here overrides the defaults (`hidden` beats `inline-flex`).
 */
function buttonVariants(props?: Parameters<typeof buttonStyles>[0]) {
  return cn(buttonStyles(props))
}

/** 20px spinner in the label colour: a faint track and a turning arc. */
function Spinner() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden
      className="size-5 animate-spin motion-reduce:animate-[spin_1.5s_linear_infinite]"
    >
      <circle cx="10" cy="10" r="7.5" opacity={0.24} />
      <path d="M17.5 10A7.5 7.5 0 0 0 10 2.5" strokeLinecap="round" />
    </svg>
  )
}

type ButtonProps = ButtonPrimitive.Props &
  VariantProps<typeof buttonStyles> & {
    /** Keeps the button's width and focus, shows a spinner over the label and ignores clicks. */
    loading?: boolean
  }

function Button({
  className,
  variant = "primary",
  size = "medium",
  loading = false,
  disabled,
  focusableWhenDisabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      data-variant={variant}
      data-size={size}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      // Base UI blocks clicks while disabled; staying focusable keeps focus on the button while it loads.
      disabled={disabled || loading}
      focusableWhenDisabled={focusableWhenDisabled || loading}
      className={cn(buttonStyles({ variant, size }), className)}
      {...props}
    >
      {loading ? (
        <>
          <span className="invisible contents">{children}</span>
          <span className="absolute inset-0 flex items-center justify-center">
            <Spinner />
          </span>
        </>
      ) : (
        children
      )}
    </ButtonPrimitive>
  )
}

export { Button, buttonVariants }
export type { ButtonProps }
