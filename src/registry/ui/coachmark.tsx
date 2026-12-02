"use client"

import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "cn"
import { X } from "lucide-react"
import * as React from "react"

/** The arrow is 14×7 and adds its height to the gap between the control and the coachmark. */
const ARROW_HEIGHT = 7

/**
 * True once the page has loaded and the browser is idle. Until then the
 * coachmark stays closed: it shouldn't pop up while the page is still
 * arriving, and an open popup marks the rest of the page with an attribute,
 * which React reports as a hydration mismatch in parts still hydrating.
 */
function usePageSettled() {
  const [settled, setSettled] = React.useState(false)
  React.useEffect(() => {
    const whenIdle = window.requestIdleCallback ?? ((callback: () => void) => window.setTimeout(callback, 1))
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout
    let handle: number | undefined
    const settle = () => {
      handle = whenIdle(() => setSettled(true))
    }
    if (document.readyState === "complete") settle()
    else window.addEventListener("load", settle, { once: true })
    return () => {
      window.removeEventListener("load", settle)
      if (handle !== undefined) cancelIdle(handle)
    }
  }, [])
  return settled
}

type CoachmarkProps = {
  /** One short sentence. A line break in a string starts a new line. */
  content: React.ReactNode
  /** Whether it shows. Your app decides, and remembers when it has been dismissed. */
  open?: boolean
  /** Shows it on mount without controlling it. */
  defaultOpen?: boolean
  /** Called with `false` when the user clicks the close button or presses Esc. */
  onOpenChange?: (open: boolean, details: PopoverPrimitive.Root.ChangeEventDetails) => void
  side?: "top" | "right" | "bottom" | "left"
  align?: "start" | "center" | "end"
  /** Gap between the control and the tip of the arrow, in px. */
  sideOffset?: number
  /** Accessible name of the close button. */
  closeLabel?: string
  /** Classes for the coachmark itself. */
  className?: string
  /** The control it points at: one element that accepts a ref and props. */
  children: React.ReactElement
}

/**
 * A one-time hint that points at a control, such as "Switch to Web apps here".
 * Needs the Relshift theme (`glass-coachmark`, `shadow-glass`, `blur-glass`
 * and the `type-*` utilities). Dark glass in light mode, white glass in dark
 * mode, with an arrow and a close button.
 *
 * It appears once the page has loaded, and stays open until the user clicks
 * the close button or presses Esc. Clicking elsewhere leaves it open, and
 * opening it doesn't move focus, so it never interrupts what the user is
 * doing. It hides while its control is scrolled out of view.
 */
function Coachmark({
  content,
  open,
  defaultOpen,
  onOpenChange,
  side = "bottom",
  align = "center",
  sideOffset = 5,
  closeLabel = "Dismiss",
  className,
  children,
}: CoachmarkProps) {
  const anchorRef = React.useRef<HTMLElement>(null)
  const anchor = useRender({ render: children, ref: anchorRef })
  const settled = usePageSettled()
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen ?? false)
  const wantsOpen = open ?? uncontrolledOpen

  return (
    <PopoverPrimitive.Root
      open={settled && wantsOpen}
      onOpenChange={(next, details) => {
        // Only the close button and Esc dismiss it.
        if (details.reason === "outside-press" || details.reason === "focus-out") {
          details.cancel()
          return
        }
        onOpenChange?.(next, details)
        if (!details.isCanceled) setUncontrolledOpen(next)
      }}
    >
      {anchor}
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner
          anchor={anchorRef}
          side={side}
          align={align}
          sideOffset={sideOffset + ARROW_HEIGHT}
          collisionPadding={12}
          arrowPadding={16}
          className="z-50 data-anchor-hidden:invisible"
        >
          <PopoverPrimitive.Popup
            data-slot="coachmark"
            initialFocus={false}
            className={cn(
              "relative flex max-w-(--available-width) items-center gap-x-2 rounded-xl bg-glass-coachmark px-4 py-3.5 text-glass-text-on-coachmark shadow-glass backdrop-blur-glass outline-none",
              "transition-[opacity,translate] duration-100 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0",
              "data-[side=bottom]:data-starting-style:-translate-y-1 data-[side=bottom]:data-ending-style:-translate-y-1",
              "data-[side=top]:data-starting-style:translate-y-1 data-[side=top]:data-ending-style:translate-y-1",
              "data-[side=left]:data-starting-style:translate-x-1 data-[side=left]:data-ending-style:translate-x-1",
              "data-[side=right]:data-starting-style:-translate-x-1 data-[side=right]:data-ending-style:-translate-x-1",
              className
            )}
          >
            <PopoverPrimitive.Arrow
              className={cn(
                "flex h-[7px] w-3.5",
                "data-[side=top]:-bottom-[7px]",
                "data-[side=bottom]:-top-[7px] data-[side=bottom]:rotate-180",
                // Turned a quarter, the 14×7 box sits 3.5px inside its own centre.
                "data-[side=left]:-right-[10.5px] data-[side=left]:-rotate-90",
                "data-[side=right]:-left-[10.5px] data-[side=right]:rotate-90"
              )}
            >
              <svg viewBox="0 0 30 10" preserveAspectRatio="none" aria-hidden className="size-full fill-glass-coachmark">
                <polygon points="0,0 30,0 15,10" />
              </svg>
            </PopoverPrimitive.Arrow>
            <PopoverPrimitive.Title render={<p />} className="flex-1 type-compact-bold whitespace-pre-line">
              {content}
            </PopoverPrimitive.Title>
            <PopoverPrimitive.Close
              aria-label={closeLabel}
              className="flex size-4 shrink-0 cursor-pointer items-center justify-center outline-none focus-visible:ring-4 focus-visible:ring-focus-ring"
            >
              {/* A 20px icon in the 16px button, so the cross is 10px wide. */}
              <X size={20} strokeWidth={2} absoluteStrokeWidth aria-hidden className="shrink-0" />
            </PopoverPrimitive.Close>
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { Coachmark }
export type { CoachmarkProps }
