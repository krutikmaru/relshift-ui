"use client"

import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "cn"
import type * as React from "react"
import { Tooltip } from "@/components/ui/tooltip"

/**
 * A bare 36px icon with no fill, for headers and toolbars. Needs the Relshift
 * theme. Its `label` is both the accessible name and the tooltip. The icon is
 * the text colour, so pass a `text-*` class to change it.
 */
const iconButtonClasses = [
  "inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-text-primary outline-none select-none",
  "focus-visible:ring-4 focus-visible:ring-focus-ring",
  "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  "data-disabled:cursor-not-allowed data-disabled:text-text-disabled",
]

type TooltipOptions = {
  /** Names the control for screen readers and is shown as its tooltip. */
  label: string
  /** Set to `false` to keep the label but show no tooltip. */
  tooltip?: boolean
  /** Key caps for the tooltip, e.g. `["⌘", "K"]`. */
  shortcut?: string[]
  /** Which side the tooltip opens on. */
  tooltipSide?: "top" | "right" | "bottom" | "left"
}

function withTooltip(control: React.ReactElement, { label, tooltip = true, shortcut, tooltipSide }: TooltipOptions) {
  if (!tooltip) return control
  return (
    <Tooltip content={label} shortcut={shortcut} side={tooltipSide}>
      {control}
    </Tooltip>
  )
}

type IconButtonProps = Omit<ButtonPrimitive.Props, "aria-label" | "className"> &
  TooltipOptions & {
    className?: string
  }

/** An icon that runs an action. */
function IconButton({ label, tooltip, shortcut, tooltipSide, className, ...props }: IconButtonProps) {
  return withTooltip(
    <ButtonPrimitive data-slot="icon-button" aria-label={label} className={cn(iconButtonClasses, className)} {...props} />,
    { label, tooltip, shortcut, tooltipSide }
  )
}

type IconLinkProps = Omit<useRender.ComponentProps<"a">, "aria-label"> & TooltipOptions

/** An icon that goes to a page. Renders an `<a>`; pass your router's link with `render`. */
function IconLink({ label, tooltip, shortcut, tooltipSide, render, className, ref, ...props }: IconLinkProps) {
  const link = useRender({
    defaultTagName: "a",
    render,
    ref,
    props: {
      "data-slot": "icon-link",
      "aria-label": label,
      ...props,
      className: cn(iconButtonClasses, className),
    },
  })
  return withTooltip(link, { label, tooltip, shortcut, tooltipSide })
}

export { IconButton, IconLink }
export type { IconButtonProps, IconLinkProps }
