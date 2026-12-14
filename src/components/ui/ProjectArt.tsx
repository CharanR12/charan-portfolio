/** Generated placeholder cover. Replace with <Image> once real project shots exist. */
export default function ProjectArt({ color, label }: { color: string; label: string }) {
  return (
    <div
      className="absolute inset-0"
      style={{
        background: `radial-gradient(120% 90% at 20% 10%, ${color} 0%, transparent 55%),
          radial-gradient(90% 80% at 90% 90%, ${color}88 0%, transparent 60%), #111`,
      }}
      role="img"
      aria-label={`${label} cover (placeholder)`}
    >
      <div className="absolute inset-[8%] rounded-lg border border-white/15 bg-black/30 backdrop-blur-md">
        <div className="flex gap-1.5 p-3">
          <span className="size-2 rounded-full bg-white/30" /><span className="size-2 rounded-full bg-white/30" /><span className="size-2 rounded-full bg-white/30" />
        </div>
        <div className="grid grid-cols-12 gap-3 px-5">
          <div className="col-span-3 h-40 rounded bg-white/10" />
          <div className="col-span-9 space-y-3">
            <div className="h-6 w-1/2 rounded bg-white/20" />
            <div className="h-24 rounded bg-white/10" />
            <div className="grid grid-cols-3 gap-3"><div className="h-12 rounded bg-white/10" /><div className="h-12 rounded bg-white/10" /><div className="h-12 rounded bg-white/10" /></div>
          </div>
        </div>
      </div>
    </div>
  );
}
