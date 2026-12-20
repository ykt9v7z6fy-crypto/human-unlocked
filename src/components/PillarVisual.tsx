import type { PillarSlug } from "@/lib/content";

const plateLabel =
  "flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.28em] text-muted";

export function PillarVisual({ variant }: { variant: PillarSlug }) {
  if (variant === "mind") {
    return (
      <div
        className="flex h-full min-h-[28rem] flex-col justify-between bg-cream-deep p-8 sm:p-12"
        aria-hidden="true"
      >
        <div className={plateLabel}>
          <span>Plate 01</span>
          <span>Attention</span>
        </div>
        <div className="relative mx-auto aspect-square w-[min(100%,16rem)]">
          <div className="absolute inset-0 rounded-full border border-ink/25" />
          <div className="absolute inset-[18%] rounded-full border border-beige-deep/80" />
          <div className="absolute left-1/2 top-[42%] h-16 w-16 -translate-x-1/2 rounded-full bg-beige" />
          <div className="absolute inset-x-0 top-1/2 h-px bg-ink/35" />
        </div>
        <p className="max-w-xs font-serif text-3xl leading-snug italic text-ink">
          What you repeat becomes the room you live in.
        </p>
      </div>
    );
  }

  if (variant === "wealth") {
    const rows = ["Notice", "Choose", "Keep", "Return"];
    return (
      <div
        className="flex h-full min-h-[28rem] flex-col justify-between bg-[#e9e1d4] p-8 sm:p-12"
        aria-hidden="true"
      >
        <div className={plateLabel}>
          <span>Plate 02</span>
          <span>Judgment</span>
        </div>
        <div className="space-y-5">
          {rows.map((row) => (
            <div
              key={row}
              className="flex items-end justify-between border-b border-ink/15 pb-3"
            >
              <span className="font-serif text-4xl tracking-[-0.03em] sm:text-5xl">
                {row}
              </span>
              <span className="mb-2 h-px w-16 bg-beige-deep" />
            </div>
          ))}
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-ink-soft">
          A record of attention, not a performance of wealth.
        </p>
      </div>
    );
  }

  return (
    <div
      className="relative flex h-full min-h-[28rem] flex-col overflow-hidden bg-[#e3d9c8] p-8 sm:p-12"
      aria-hidden="true"
    >
      <div className={plateLabel}>
        <span>Plate 03</span>
        <span>Practice</span>
      </div>
      <div className="mt-auto">
        <p className="font-serif text-7xl leading-none tracking-[-0.04em] italic sm:text-8xl lg:text-9xl">
          Become
        </p>
        <div className="mt-8 h-px w-full bg-ink/25" />
        <p className="mt-6 max-w-xs text-sm leading-relaxed text-ink-soft">
          Capability is what remains after you return.
        </p>
      </div>
    </div>
  );
}
