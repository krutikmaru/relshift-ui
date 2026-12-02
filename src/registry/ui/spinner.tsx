import { cn } from "cn"
import type * as React from "react"

/**
 * Indeterminate spinner in `currentColor`: a faint track and a turning arc.
 * 20px with a 2px stroke; size it with a `size-*` class and the stroke stays
 * 2px. It spins slower when the user asks for reduced motion.
 *
 * Hidden from screen readers unless you give it an `aria-label`, which makes
 * it a status that is announced.
 */
function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  const labelled = props["aria-label"] !== undefined || props["aria-labelledby"] !== undefined
  return (
    <svg
      data-slot="spinner"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      role={labelled ? "status" : undefined}
      aria-hidden={labelled ? undefined : true}
      className={cn("size-5 shrink-0 animate-spin motion-reduce:animate-[spin_1.5s_linear_infinite]", className)}
      {...props}
    >
      <circle cx="10" cy="10" r="7.5" opacity={0.24} vectorEffect="non-scaling-stroke" />
      <path d="M17.5 10A7.5 7.5 0 0 0 10 2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

export { Spinner }
