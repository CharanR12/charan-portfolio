"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HERO_SUB, POSITIONING } from "@/lib/content";
import Clock from "@/components/layout/Clock";

const NAME = ["C", "H", "A", "R", "A", "N"];

/**
 * Tile grid. Desktop 6×4, mobile 3×6. Empty tiles are see-through so the
 * particle portrait (fixed canvas behind) reads "inside" the grid.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const intro = () => {
        if (reduce) return;
        gsap.timeline()
          .from(".hero-tile", { opacity: 0, scale: 0.94, duration: 0.9, ease: "expo.out", stagger: { each: 0.025, from: "random" } })
          .from(".hero-letter", { yPercent: 60, opacity: 0, duration: 0.9, ease: "steps(6)", stagger: 0.07 }, "-=0.6")
          .from(".hero-copy > *", { opacity: 0, y: 14, duration: 0.8, stagger: 0.08, ease: "power3.out" }, "-=0.6");
      };
      if (document.documentElement.dataset.loaded) intro();
      else window.addEventListener("preloader:done", intro, { once: true });

      if (!reduce) {
        gsap.to(".hero-grid", {
          yPercent: -12, opacity: 0.0, ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      }
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="top"
      data-stage="0"
      data-opacity="1"
      data-shift="1"
      className="relative min-h-[100dvh] px-3 md:px-4 pt-20 pb-3 md:pb-4 flex"
    >
      <h1 className="sr-only">Charan R — UI/UX Designer & Developer</h1>
      <div className="hero-grid grid flex-1 gap-2 grid-cols-3 grid-rows-7 md:grid-cols-6 md:grid-rows-4">
        {/* intro tile */}
        <div className="hero-tile hero-copy tile col-span-3 row-span-2 md:col-span-2 md:row-span-2 bg-gold text-ink p-5 md:p-7 flex flex-col justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em]">Hello, I&apos;m Charan —</p>
          <div>
            <p className="font-serif text-4xl md:text-5xl leading-[0.95]">{POSITIONING}</p>
            <p className="mt-4 text-sm md:text-base leading-relaxed text-ink/75 max-w-sm">{HERO_SUB}</p>
          </div>
        </div>

        {/* see-through tiles (portrait shows through) */}
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={`e${i}`} className={`hero-tile tile tile-hover ${i < 6 ? "" : "hidden md:block"}`} aria-hidden="true" />
        ))}

        {/* name, one pixel letter per tile */}
        {NAME.map((l, i) => (
          <div key={i} aria-hidden="true" className="hero-tile tile tile-hover flex items-center justify-center overflow-hidden bg-ink/50">
            <span className="hero-letter font-serif text-gold text-[22vw] md:text-[10vw] leading-none select-none">{l}</span>
          </div>
        ))}

        {/* meta tiles */}
        <div className="hero-tile tile hidden md:flex flex-col justify-between p-5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60">
          <span>Based in</span>
          <span className="text-white">India · IST<br /><Clock className="text-gold" /></span>
        </div>
        <div className="hero-tile tile hidden md:flex flex-col justify-between p-5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60">
          <span>Status</span>
          <span className="flex items-center gap-2 text-white"><span className="size-2 rounded-full bg-gold animate-pulse" />Open to work</span>
        </div>
        <div className="hero-tile tile col-span-3 md:col-span-4 flex items-center justify-between p-5 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60">
          <span>Design · Build · Ship</span>
          <span className="flex items-center gap-3">Scroll
            <span className="relative h-8 w-px bg-white/20 overflow-hidden"><span className="absolute inset-x-0 top-0 h-1/2 bg-gold animate-scroll-cue" /></span>
          </span>
        </div>
      </div>
    </section>
  );
}
