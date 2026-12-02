import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cn } from "cn"

type SwitchProps = Omit<SwitchPrimitive.Root.Props, "className"> & {
  className?: string
}

/**
 * 40×24 on/off switch. Needs the Relshift theme. Grey when off, black (white
 * in dark mode) when on; the thumb slides 16px. Disabled switches turn a
 * lighter grey. Name it with a `<label>` around it, `aria-label` or
 * `aria-labelledby`.
 */
function Switch({ className, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        "inline-flex h-6 w-10 shrink-0 cursor-pointer items-center rounded-full bg-background-tertiary transition-colors ease-out outline-none data-checked:bg-background-inverse",
        "focus-visible:ring-4 focus-visible:ring-focus-ring",
        "data-disabled:cursor-not-allowed data-disabled:bg-background-disabled data-disabled:data-checked:bg-background-quaternary",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="block size-4 translate-x-1 rounded-full bg-background-primary shadow-xs transition-transform data-checked:translate-x-5 data-disabled:opacity-70"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
export type { SwitchProps }
