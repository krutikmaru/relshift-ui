import { colors, glass, radius, typography } from '@/theme/tokens';

const groups: { title: string; names: string[] }[] = [
  { title: 'Text', names: ['text-primary', 'text-secondary', 'text-tertiary', 'text-disabled', 'text-link-primary', 'text-accent', 'text-positive', 'text-warning', 'text-negative'] },
  { title: 'Background', names: ['background-primary', 'background-secondary', 'background-tertiary', 'background-quaternary', 'background-inverse', 'background-modal', 'background-brand', 'background-negative-primary'] },
  { title: 'Lines', names: ['divider', 'border-secondary', 'border-tertiary', 'border-primary', 'focus-ring'] },
  { title: 'Glass', names: ['glass-background-primary', 'glass-background-secondary', 'glass-background-tertiary', 'glass-badge', 'glass-text-primary', 'glass-text-secondary'] },
];

/** Colour swatches drawn from the live tokens, so they follow the theme toggle. */
export function ColorSwatches() {
  return (
    <div className="not-prose my-6 flex flex-col gap-y-8">
      {groups.map((group) => (
        <section key={group.title} className="flex flex-col gap-y-3">
          <h3 className="type-compact text-text-secondary">{group.title}</h3>
          <ul className="grid grid-cols-2 gap-3 min-720:grid-cols-3">
            {group.names.map((name) => {
              const isGlass = name in glass;
              return (
                <li key={name} className="flex items-center gap-x-3">
                  <span
                    className="relative size-10 shrink-0 overflow-hidden rounded-xl inset-ring inset-ring-border-secondary"
                    // Glass and translucent tints are shown over a checker, like the surfaces they sit on.
                    style={{
                      backgroundImage: `linear-gradient(var(--${name}), var(--${name})), conic-gradient(var(--background-tertiary) 25%, transparent 0 50%, var(--background-tertiary) 0 75%, transparent 0)`,
                      backgroundSize: '100% 100%, 10px 10px',
                    }}
                  />
                  <span className="flex min-w-0 flex-col">
                    <code className="truncate font-mono text-[13px] leading-5 text-text-primary">{name}</code>
                    <span className="truncate type-caption text-text-tertiary">
                      {isGlass ? 'Both themes' : name in colors ? 'Light / dark' : ''}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

/** Each type style set in itself. */
export function TypeSpecimen() {
  return (
    <div className="not-prose my-6 flex flex-col divide-y divide-divider">
      {Object.entries(typography).map(([name, style]) => (
        <div key={name} className="flex items-baseline justify-between gap-x-6 py-3">
          <span
            className="truncate text-text-primary"
            style={{ fontSize: style.size, lineHeight: `${style.leading}px`, letterSpacing: style.tracking, fontWeight: style.weight }}
          >
            {style.size >= 44 ? 'Aa' : 'The quick brown fox'}
          </span>
          <span className="shrink-0 text-end">
            <code className="block font-mono text-[13px] leading-5 text-text-primary">type-{name}</code>
            <span className="type-caption text-text-tertiary">
              {style.size}/{style.leading} · {style.weight}
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}

/** Radius scale as tiles. */
export function RadiusScale() {
  return (
    <ul className="not-prose my-6 grid grid-cols-3 gap-3 min-720:grid-cols-6">
      {Object.entries(radius).map(([name, value]) => (
        <li key={name} className="flex flex-col items-center gap-y-2">
          <span className="block size-16 bg-background-tertiary" style={{ borderRadius: value }} />
          <span className="type-caption-bold text-text-primary">
            {name} <span className="text-text-tertiary">{value}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
