"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CAPABILITIES } from "@/lib/content";
import SplitReveal from "@/components/motion/SplitReveal";

const STAGE: Record<string, number> = { design: 2, build: 3, ops: 4 };

export default function Capabilities() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".cap-panel").forEach((p) => {
        gsap.from(p.querySelectorAll(".cap-item"), {
          opacity: 0, x: -16, stagger: 0.08, duration: 0.6, ease: "power2.out",
          scrollTrigger: { trigger: p, start: "top 55%" },
        });
        gsap.fromTo(p.querySelector(".cap-index"), { yPercent: 30 }, {
          yPercent: -30, ease: "none",
          scrollTrigger: { trigger: p, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="capabilities" className="relative">
      {CAPABILITIES.map((c) => (
        <div
          key={c.key}
          data-stage={STAGE[c.key]}
          data-opacity="1"
          data-shift="1"
          className="cap-panel relative min-h-[100dvh] grid md:grid-cols-2 items-end md:items-center px-5 md:px-10 pt-24 pb-16 md:py-24"
        >
          <div className="relative z-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/50 mb-6">
              (02) — {c.index} / 03
            </p>
            <SplitReveal as="h3" className="font-serif text-white text-[18vw] md:text-[10vw] leading-[0.85] tracking-[-0.03em]">
              {c.title}
            </SplitReveal>
            <p className="mt-4 text-white/60 max-w-sm">{c.line}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {c.items.map((it) => (
                <li key={it} className="cap-item rounded-full border border-white/15 px-3 py-1 text-xs text-white/80">{it}</li>
              ))}
            </ul>
          </div>
          <span
            aria-hidden="true"
            className="cap-index pointer-events-none absolute right-5 md:right-10 bottom-10 font-serif text-[30vw] md:text-[16vw] leading-none text-white/[0.04]"
          >
            {c.index}
          </span>
        </div>
      ))}
    </section>
  );
}
