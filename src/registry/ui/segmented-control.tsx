"use client"

import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import * as React from "react"

/**
 * Segmented control. Needs the Relshift theme (colour tokens, `type-*`
 * utilities and `shadow-pill`). Options sit on a round track and a pill slides
 * under the chosen one in 200ms. Options other than the chosen one stay grey,
 * even on hover.
 */
const trackStyles = cva("relative isolate flex w-fit shrink-0 items-center rounded-full select-none", {
  variants: {
    variant: {
      /** Grey track with a pill in the page colour. For the page. */
      default: "gap-0.5 bg-background-tertiary p-1 [--segmented-pill:var(--background-primary)]",
      /** Glass track and pill. For menus, popovers and other glass surfaces. */
      glass: "gap-0.5 bg-glass-background-secondary p-1 [--segmented-pill:var(--glass-background-primary)]",
      /** No track and no pill: the chosen option takes the surrounding text colour. */
      ghost: "",
    },
    size: {
      /** 36px. */
      medium: "h-9",
      /** 44px. */
      large: "h-11",
      /** 36px on phones, 44px from 720px up. */
      responsive: "h-9 min-720:h-11",
      /** 36px, square options for 20px icons. */
      "icon-medium": "h-9",
      /** 44px, square options for 20px icons. */
      "icon-large": "h-11",
    },
  },
  defaultVariants: { variant: "default", size: "medium" },
})

const itemStyles = cva(
  [
    "relative flex h-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full whitespace-nowrap outline-none transition-colors duration-200",
    "focus-visible:ring-4 focus-visible:ring-focus-ring",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
    "data-disabled:cursor-not-allowed",
  ],
  {
    variants: {
      variant: {
        default:
          "text-text-tertiary data-active:text-text-primary data-checked:text-text-primary data-disabled:text-text-disabled data-disabled:data-checked:text-text-disabled",
        glass:
          "text-glass-text-tertiary data-active:text-glass-text-primary data-checked:text-glass-text-primary data-disabled:text-glass-text-disabled data-disabled:data-checked:text-glass-text-disabled",
        ghost:
          "text-text-tertiary data-active:text-inherit data-checked:text-inherit data-disabled:text-text-disabled data-disabled:data-checked:text-text-disabled",
      },
      size: {
        /** 14px label, 16px icons. */
        medium: "px-2 type-compact-bold [&_svg:not([class*='size-'])]:size-4",
        /** 16px label, 20px icons. */
        large: "px-3 type-body-bold [&_svg:not([class*='size-'])]:size-5",
        responsive:
          "px-2 type-compact-bold min-720:px-3 min-720:type-body-bold [&_svg:not([class*='size-'])]:size-4 min-720:[&_svg:not([class*='size-'])]:size-5",
        "icon-medium": "aspect-square [&_svg:not([class*='size-'])]:size-5",
        "icon-large": "aspect-square [&_svg:not([class*='size-'])]:size-5",
      },
    },
  }
)

/**
 * The chosen option's own fill, used until the sliding pill has been
 * measured: on the server, before hydration and without JavaScript.
 */
const restingPill =
  "data-active:bg-(--segmented-pill) data-active:shadow-pill data-checked:bg-(--segmented-pill) data-checked:shadow-pill"

type TrackProps = VariantProps<typeof trackStyles>
type Variant = NonNullable<TrackProps["variant"]>
type Size = NonNullable<TrackProps["size"]>

const SegmentedContext = React.createContext<{ variant: Variant; size: Size; measured: boolean }>({
  variant: "default",
  size: "medium",
  measured: false,
})

function itemClassName(variant: Variant, size: Size, measured: boolean, className?: string) {
  return cn(itemStyles({ variant, size }), !measured && variant !== "ghost" && restingPill, className)
}

type PillBox = { x: number; width: number }

/**
 * Places the pill under the option `selector` matches. Measures after every
 * render, since the chosen option may have changed, and whenever the track
 * resizes (a late font, a breakpoint). The pill finds the track through its
 * own parent, so refs passed to the track are left alone.
 */
function useSlidingPill(enabled: boolean, selector: string) {
  const pillRef = React.useRef<HTMLSpanElement>(null)
  const [box, setBox] = React.useState<PillBox | null>(null)
  const [animate, setAnimate] = React.useState(false)

  const measure = React.useCallback(() => {
    const target = enabled ? pillRef.current?.parentElement?.querySelector<HTMLElement>(selector) : null
    setBox((previous) => {
      if (!target) return null
      const next = { x: target.offsetLeft, width: target.offsetWidth }
      return previous?.x === next.x && previous.width === next.width ? previous : next
    })
  }, [enabled, selector])

  React.useLayoutEffect(measure)

  React.useEffect(() => {
    const track = pillRef.current?.parentElement
    if (!enabled || !track) return
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    return () => observer.disconnect()
  }, [enabled, measure])

  // Slide only once the pill is in place, so it doesn't sweep in on load.
  React.useEffect(() => {
    if (!box || animate) return
    const frame = requestAnimationFrame(() => setAnimate(true))
    return () => cancelAnimationFrame(frame)
  }, [box, animate])

  const pill = enabled ? (
    <span
      ref={pillRef}
      aria-hidden
      data-slot="segmented-control-pill"
      hidden={!box}
      className={cn(
        "pointer-events-none absolute inset-y-1 left-0 -z-10 rounded-full bg-(--segmented-pill) shadow-pill",
        animate && "transition-[width,translate] duration-200 motion-reduce:transition-none"
      )}
      style={box ? { width: box.width, translate: `${box.x}px` } : undefined}
    />
  ) : null

  return { pill, measured: box !== null }
}

type SegmentedControlProps<Value> = Omit<RadioGroup.Props<Value>, "className"> &
  TrackProps & {
    className?: string
  }

/**
 * Two or more options on a round track; picking one slides the pill under it.
 * A radio group: arrow keys move between options and choose them.
 */
function SegmentedControl<Value>({
  value: valueProp,
  defaultValue,
  onValueChange,
  variant = "default",
  size = "medium",
  className,
  children,
  ...props
}: SegmentedControlProps<Value>) {
  // Base UI keeps the value too. Holding it here re-renders the track on a
  // change, so the pill starts moving in the same frame as the label.
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue)
  const value = valueProp !== undefined ? valueProp : uncontrolledValue
  const resolvedVariant = variant ?? "default"
  const resolvedSize = size ?? "medium"
  const { pill, measured } = useSlidingPill(
    resolvedVariant !== "ghost",
    '[data-slot="segmented-control-item"][data-checked]'
  )
  const context = React.useMemo(
    () => ({ variant: resolvedVariant, size: resolvedSize, measured }),
    [resolvedVariant, resolvedSize, measured]
  )

  return (
    <SegmentedContext.Provider value={context}>
      <RadioGroup<Value>
        data-slot="segmented-control"
        data-variant={resolvedVariant}
        data-size={resolvedSize}
        // `null` keeps the group controlled while nothing is chosen.
        value={(value ?? null) as Value}
        onValueChange={(next, details) => {
          onValueChange?.(next, details)
          if (!details.isCanceled) setUncontrolledValue(next)
        }}
        className={cn(trackStyles({ variant: resolvedVariant, size: resolvedSize }), className)}
        {...props}
      >
        {children}
        {pill}
      </RadioGroup>
    </SegmentedContext.Provider>
  )
}

type SegmentedControlItemProps<Value> = Omit<Radio.Root.Props<Value>, "className"> & {
  className?: string
}

/** One option. Give icon-only options an `aria-label`. */
function SegmentedControlItem<Value>({ className, ...props }: SegmentedControlItemProps<Value>) {
  const { variant, size, measured } = React.useContext(SegmentedContext)
  return (
    <Radio.Root
      data-slot="segmented-control-item"
      className={itemClassName(variant, size, measured, className)}
      {...props}
    />
  )
}

type SegmentedNavProps = React.ComponentProps<"nav"> & TrackProps

/**
 * A segmented control of links, for switching between pages. Mark the current
 * page's link `active`; the pill moves when that changes.
 */
function SegmentedNav({ variant = "default", size = "medium", className, children, ...props }: SegmentedNavProps) {
  const resolvedVariant = variant ?? "default"
  const resolvedSize = size ?? "medium"
  const { pill, measured } = useSlidingPill(resolvedVariant !== "ghost", '[data-slot="segmented-nav-item"][data-active]')
  const context = React.useMemo(
    () => ({ variant: resolvedVariant, size: resolvedSize, measured }),
    [resolvedVariant, resolvedSize, measured]
  )

  return (
    <SegmentedContext.Provider value={context}>
      <nav
        data-slot="segmented-nav"
        data-variant={resolvedVariant}
        data-size={resolvedSize}
        className={cn(trackStyles({ variant: resolvedVariant, size: resolvedSize }), className)}
        {...props}
      >
        {children}
        {pill}
      </nav>
    </SegmentedContext.Provider>
  )
}

type SegmentedNavItemProps = useRender.ComponentProps<"a"> & {
  /** The current page. The pill sits under it and it gets `aria-current="page"`. */
  active?: boolean
}

/** One link. Renders an `<a>`; pass your router's link with `render`. */
function SegmentedNavItem({ active = false, render, className, ref, ...props }: SegmentedNavItemProps) {
  const { variant, size, measured } = React.useContext(SegmentedContext)
  return useRender({
    defaultTagName: "a",
    render,
    ref,
    state: { active },
    props: {
      "data-slot": "segmented-nav-item",
      "aria-current": active ? "page" : undefined,
      ...props,
      className: itemClassName(variant, size, measured, className),
    },
  })
}

export { SegmentedControl, SegmentedControlItem, SegmentedNav, SegmentedNavItem }
export type { SegmentedControlProps, SegmentedControlItemProps, SegmentedNavProps, SegmentedNavItemProps }
