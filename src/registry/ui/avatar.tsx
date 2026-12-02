import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar"
import { cn } from "cn"

type AvatarProps = Omit<AvatarPrimitive.Root.Props, "children" | "className"> & {
  /** The person's or team's name: the accessible name, and the first letter is the fallback. */
  name: string
  /** Image URL. The first letter of `name` shows when there is none or it fails to load. */
  src?: string | null
  /** `circle` for people, `squircle` (30% corners) for teams. */
  shape?: "circle" | "squircle"
  /** Size it with a `size-*` class. The letter scales with the box. */
  className?: string
}

/**
 * Profile picture, or the first letter of the name on grey. Needs the Relshift
 * theme. 40px unless you pass a `size-*` class.
 */
function Avatar({ name, src, shape = "circle", className, ...props }: AvatarProps) {
  const initial = (Array.from(name.trim())[0] ?? "").toUpperCase()
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-shape={shape}
      className={cn(
        "@container relative inline-flex size-10 shrink-0 overflow-hidden bg-background-primary align-middle select-none",
        shape === "circle" ? "rounded-full" : "rounded-[30%]",
        className
      )}
      {...props}
    >
      {src ? (
        <AvatarPrimitive.Image
          src={src}
          alt={`Avatar of ${name}`}
          // Google and GitHub profile pictures refuse requests that send a referrer.
          referrerPolicy="no-referrer"
          className="size-full object-cover"
        />
      ) : null}
      {/* With an image, wait before showing the letter, so a fast image doesn't flash it. */}
      <AvatarPrimitive.Fallback
        delay={src ? 600 : 0}
        role="img"
        aria-label={`Avatar of ${name}`}
        // The title weight (652). No type-* style fits, because the letter scales with the box.
        className="flex size-full items-center justify-center bg-background-tertiary text-[45cqw] leading-none font-[652] text-text-secondary"
      >
        {initial}
      </AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  )
}

export { Avatar }
export type { AvatarProps }
