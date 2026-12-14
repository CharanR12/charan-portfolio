"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS } from "@/lib/content";
import SplitReveal from "@/components/motion/SplitReveal";

/** Numbered rows; a cover preview follows the cursor on hover (desktop). */
export default function Work() {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (!reduce) {
        // rows ahead of the reading line sit faded, like a list being revealed
        gsap.utils.toArray<HTMLElement>(".w-row").forEach((r) => {
          gsap.fromTo(r, { opacity: 0.2 }, {
            opacity: 1, ease: "none",
            scrollTrigger: { trigger: r, start: "top 95%", end: "top 60%", scrub: true },
          });
        });
      }
      if (preview.current && window.matchMedia("(pointer: fine)").matches) {
        const x = gsap.quickTo(preview.current, "x", { duration: 0.5, ease: "power3" });
        const y = gsap.quickTo(preview.current, "y", { duration: 0.5, ease: "power3" });
        const move = (e: PointerEvent) => { x(e.clientX + 24); y(e.clientY - 120); };
        window.addEventListener("pointermove", move);
        return () => window.removeEventListener("pointermove", move);
      }
    }, root);
    return () => ctx.revert();
  }, []);

  const p = hover === null ? null : PROJECTS[hover];

  return (
    <section ref={root} id="work" className="light-grad px-4 md:px-10 py-28 md:py-40">
      <div className="max-w-5xl mx-auto">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink/60">Selected work</p>
        <SplitReveal as="h2" className="mt-4 uppercase font-medium tracking-tight leading-[0.92] text-[13vw] md:text-[6.5vw]">
          Things I&apos;ve made
        </SplitReveal>

        <ul className="mt-16 border-t border-ink/20" onPointerLeave={() => setHover(null)}>
          {PROJECTS.map((pr, i) => (
            <li key={pr.slug} className="w-row border-b border-ink/20">
              <Link href={`/work/${pr.slug}`} onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}
                className="group grid grid-cols-[auto_1fr] md:grid-cols-[120px_1fr_auto] gap-x-6 gap-y-2 py-8 md:py-10 items-baseline">
                <span className="font-serif text-4xl md:text-5xl transition-colors group-hover:text-[#8a5a10]">{pr.n}</span>
                <div>
                  <h3 className="text-3xl md:text-4xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-2">{pr.title}</h3>
                  <p className="mt-2 text-ink/70 max-w-xl">{pr.summary}</p>
                </div>
                <div className="col-start-2 md:col-start-3 font-mono text-[11px] uppercase tracking-widest text-ink/60 md:text-right">
                  <p>{pr.role}</p><p>{pr.year}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* cursor-follow preview */}
      <div ref={preview} aria-hidden="true"
        className={`hidden md:block fixed left-0 top-0 z-40 pointer-events-none w-[300px] aspect-[4/3] rounded-xl overflow-hidden shadow-2xl transition-[opacity,scale] duration-300 ${p ? "opacity-100 scale-100" : "opacity-0 scale-90"}`}>
        {p && (
          <div className="absolute inset-0 grid place-items-center" style={{ background: `linear-gradient(135deg, ${p.tone}, #0e0d0b)` }}>
            <span className="font-serif text-6xl text-ink/80">{p.n}</span>
            <span className="absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-widest text-white/70">Cover placeholder</span>
          </div>
        )}
      </div>
    </section>
  );
}
