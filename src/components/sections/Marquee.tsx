import { TOOLS } from "@/lib/content";

export default function Marquee() {
  const row = [...TOOLS, ...TOOLS];
  return (
    <div data-stage="4" data-opacity="0.25" data-shift="1" className="relative border-y border-white/10 py-6 overflow-hidden bg-black/40 backdrop-blur-sm">
      <div className="marquee flex w-max gap-12 font-serif text-5xl md:text-7xl text-white/80" aria-label={`Tools: ${TOOLS.join(", ")}`}>
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12" aria-hidden={i >= TOOLS.length}>
            {t}<span className="text-[var(--gold)] text-3xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
