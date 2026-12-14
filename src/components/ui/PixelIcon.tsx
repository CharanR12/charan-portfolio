// 9×9 bitmap icons drawn as tiles — part of the pixel language.
const ICONS: Record<string, string[]> = {
  search: [
    "..#####..", ".#.....#.", "#.......#", "#.......#", "#.......#",
    ".#.....#.", "..#####..", "......##.", ".......##",
  ],
  pen: [
    ".......##", "......###", ".....###.", "....###..", "...###...",
    "..###....", ".###.....", "##.......", "#........",
  ],
  code: [
    ".........", "..#...#..", ".#.....#.", "#...#...#", "#..#....#",
    "#.#.....#", ".#.....#.", "..#...#..", ".........",
  ],
  rocket: [
    "....#....", "...###...", "...###...", "..#####..", "..##.##..",
    "..#####..", ".#######.", "#..###..#", "...#.#...",
  ],
};

export default function PixelIcon({ name, className = "" }: { name: string; className?: string }) {
  const rows = ICONS[name] ?? ICONS.search;
  return (
    <div className={`grid grid-cols-9 gap-[3px] ${className}`} aria-hidden="true">
      {rows.flatMap((r, y) =>
        r.split("").map((c, x) => (
          <span key={`${x}-${y}`} className={`px aspect-square rounded-[2px] ${c === "#" ? "bg-gold" : "bg-white/[0.04]"}`} />
        ))
      )}
    </div>
  );
}
