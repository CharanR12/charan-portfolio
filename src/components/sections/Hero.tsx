"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { INTRO } from "@/lib/content";
import Clock from "@/components/layout/Clock";

const NAME = ["C", "H", "A", "R", "A", "N"];

/**
 * 6×4 tile grid (3 cols on mobile). Empty tiles pulse gold at random,
 * letter tiles invert on hover.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (!reduce) {
        gsap.timeline()
          .from(".h-tile", { opacity: 0, duration: 0.6, ease: "power2.out", stagger: { each: 0.03, from: "random" } })
          .from(".h-letter", { yPercent: 100, duration: 0.7, ease: "steps(5)", stagger: 0.08 }, "-=0.5")
          .from(".h-intro > *", { opacity: 0, duration: 0.01, stagger: 0.12 }, "-=0.4");

        // ambient: a random empty tile glows now and then
        const empties = gsap.utils.toArray<HTMLElement>(".h-empty");
        const pulse = () => {
          const t = empties[(Math.random() * empties.length) | 0];
          if (t && t.offsetParent) {
            t.classList.add("tile-glow");
            gsap.delayedCall(0.9, () => t.classList.remove("tile-glow"));
          }
          gsap.delayedCall(0.5 + Math.random() * 1.2, pulse);
        };
        gsap.delayedCall(1.5, pulse);
      }
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="top" className="min-h-[100dvh] p-2 md:p-3 pb-24 flex">
      <h1 className="sr-only">Charan R — {INTRO.tagline}</h1>
      <div className="grid flex-1 gap-2 grid-cols-3 auto-rows-[minmax(90px,1fr)] md:grid-cols-6 md:grid-rows-4">
        {/* intro */}
        <div className="h-tile h-intro tile !bg-gold !border-gold text-ink col-span-3 md:col-span-1 p-4 md:p-5 flex flex-col justify-between font-mono text-[11px] md:text-xs uppercase leading-snug tracking-wide">
          <p>{INTRO.hello.split(" ").map((w, i) => <span key={i} className="block">{w}</span>)}</p>
          <p className="mt-6">{INTRO.role}</p>
        </div>

        {/* empties row 1 */}
        {[0, 1, 2].map((i) => <div key={`a${i}`} className="h-tile h-empty tile hidden md:block" aria-hidden="true" />)}

        {/* photo */}
        <div className="h-tile tile col-span-3 row-span-2 md:col-span-2 md:row-span-2 relative overflow-hidden !bg-[#1d1a13] min-h-[260px]">
          <Image src="/Color.png" alt="Portrait of Charan R" fill priority sizes="(min-width:768px) 33vw, 100vw"
            className="object-cover object-[50%_18%] grayscale brightness-125 contrast-110" />
          <div className="absolute inset-0 bg-gold mix-blend-color opacity-80" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" aria-hidden="true" />
          <span className="absolute left-4 bottom-3 font-mono text-[10px] uppercase tracking-widest text-white/80">{INTRO.tagline}</span>
        </div>

        {/* empties row 2 */}
        {[0, 1, 2, 3].map((i) => <div key={`b${i}`} className="h-tile h-empty tile hidden md:block" aria-hidden="true" />)}

        {/* name */}
        {NAME.map((l, i) => (
          <div key={i} aria-hidden="true"
            className="h-tile tile group grid place-items-center overflow-hidden hover:!bg-gold hover:!border-gold transition-colors duration-300">
            <span className="h-letter block font-serif text-[22vw] md:text-[9vw] leading-none text-[#e9e2d3] group-hover:text-ink transition-colors duration-300">{l}</span>
          </div>
        ))}

        {/* bottom row */}
        <div className="h-tile tile hidden md:flex flex-col justify-between p-5 font-mono text-[11px] uppercase tracking-widest text-white/50">
          <span>Based in</span>
          <span className="text-white">{INTRO.location}<br /><Clock className="text-gold" /></span>
        </div>
        <div className="h-tile tile hidden md:flex flex-col justify-between p-5 font-mono text-[11px] uppercase tracking-widest text-white/50">
          <span>Status</span>
          <span className="flex items-center gap-2 text-white"><span className="size-2 rounded-full bg-gold animate-pulse" />Open to work</span>
        </div>
        {[0, 1, 2].map((i) => <div key={`c${i}`} className="h-tile h-empty tile hidden md:block" aria-hidden="true" />)}
        <div className="h-tile tile col-span-3 md:col-span-1 flex items-center justify-between md:flex-col md:items-start p-5 font-mono text-[11px] uppercase tracking-widest text-white/50">
          <span>Scroll</span>
          <span className="relative h-8 w-px bg-white/20 overflow-hidden"><span className="absolute inset-x-0 top-0 h-1/2 bg-gold animate-scroll-cue" /></span>
        </div>
      </div>
    </section>
  );
}
