import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip"
import { cn } from "cn"
import type * as React from "react"
import { Kbd } from "@/components/ui/kbd"

/**
 * Mount once near the root of your app. Tooltips then open as soon as the
 * pointer arrives, and moving from one trigger to the next swaps them without
 * animating. Without it, tooltips wait 600ms before they open.
 */
function TooltipProvider({ delay = 0, ...props }: TooltipPrimitive.Provider.Props) {
  return <TooltipPrimitive.Provider delay={delay} {...props} />
}

type TooltipProps = {
  /** The tooltip text. A line break in a string starts a new line. */
  content: React.ReactNode
  /** Key caps after the text, e.g. `["⌘", "K"]`. */
  shortcut?: string[]
  side?: "top" | "right" | "bottom" | "left"
  align?: "start" | "center" | "end"
  /** Gap between the trigger and the tooltip, in px. */
  sideOffset?: number
  /** Milliseconds before it opens on hover. Defaults to the provider's delay. */
  delay?: number
  /** Stops the tooltip from opening. */
  disabled?: boolean
  /** Classes for the tooltip itself. */
  className?: string
  /** The control it describes: one element that accepts a ref and props, such as a button or a link. */
  children: React.ReactElement
}

/**
 * Glass tooltip. Needs the Relshift theme (colour tokens, `type-*` utilities,
 * `shadow-glass` and `blur-glass`). Dark glass in both themes, like menus; it
 * slides 4px away from its trigger as it fades. Hidden below 720px, where
 * there is no hover.
 */
function Tooltip({
  content,
  shortcut,
  side = "bottom",
  align = "center",
  sideOffset = 8,
  delay,
  disabled,
  className,
  children,
}: TooltipProps) {
  return (
    <TooltipPrimitive.Root disabled={disabled}>
      <TooltipPrimitive.Trigger delay={delay} render={children} />
      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Positioner side={side} align={align} sideOffset={sideOffset} className="z-50">
          <TooltipPrimitive.Popup
            data-slot="tooltip"
            className={cn(
              "hidden max-w-[220px] items-center rounded-lg bg-glass-background-primary px-2 py-1.5 type-caption-bold whitespace-pre-line text-glass-text-primary shadow-glass backdrop-blur-glass select-none min-720:flex",
              "transition-[opacity,translate] duration-100 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0 data-instant:transition-none",
              "data-[side=bottom]:data-starting-style:-translate-y-1 data-[side=bottom]:data-ending-style:-translate-y-1",
              "data-[side=top]:data-starting-style:translate-y-1 data-[side=top]:data-ending-style:translate-y-1",
              "data-[side=left]:data-starting-style:translate-x-1 data-[side=left]:data-ending-style:translate-x-1",
              "data-[side=right]:data-starting-style:-translate-x-1 data-[side=right]:data-ending-style:-translate-x-1",
              className
            )}
          >
            {content}
            {shortcut && <Kbd keys={shortcut} variant="tooltip" className="ps-2" />}
          </TooltipPrimitive.Popup>
        </TooltipPrimitive.Positioner>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  )
}

export { Tooltip, TooltipProvider }
export type { TooltipProps }
