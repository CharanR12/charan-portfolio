"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HERO_SUB, POSITIONING } from "@/lib/content";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const intro = () => {
        if (reduce) return;
        gsap.timeline()
          .from(".hero-char", { yPercent: 120, rotate: 6, stagger: 0.04, duration: 1.3, ease: "expo.out" })
          .from(".hero-fade", { opacity: 0, y: 20, stagger: 0.1, duration: 1, ease: "power3.out" }, "-=0.9");
      };
      if (document.documentElement.dataset.loaded) intro();
      else window.addEventListener("preloader:done", intro, { once: true });

      if (!reduce) {
        gsap.to(".hero-title", {
          yPercent: -40, scale: 0.92, opacity: 0, ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to(".hero-fade", {
          opacity: 0, ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "40% top", scrub: true },
        });
      }
    }, root);
    return () => ctx.revert();
  }, []);

  const name = "Charan";

  return (
    <section
      ref={root}
      id="top"
      data-stage="0"
      data-opacity="1"
      data-shift="1"
      className="relative min-h-[100dvh] flex flex-col justify-end px-5 md:px-10 pb-10 pt-28 overflow-hidden"
    >
      <p className="hero-fade font-mono text-[11px] uppercase tracking-[0.25em] text-white/50 mb-4">
        (00) — The idea
      </p>
      <h1 className="hero-title font-serif text-white leading-[0.82] text-[30vw] md:text-[22vw] tracking-[-0.03em]">
        <span className="sr-only">Charan R — UI/UX Designer & Developer</span>
        <span aria-hidden="true" className="flex overflow-hidden pb-[0.06em]">
          {name.split("").map((c, i) => (
            <span key={i} className="hero-char inline-block">{c}</span>
          ))}
          <span className="hero-char inline-block italic text-white/40">.</span>
        </span>
      </h1>
      <div className="mt-6 grid md:grid-cols-12 gap-6 items-end">
        <p className="hero-fade md:col-span-5 font-serif italic text-3xl md:text-5xl text-white">{POSITIONING}</p>
        <p className="hero-fade md:col-span-4 md:col-start-7 text-white/60 text-sm md:text-base leading-relaxed max-w-sm">
          {HERO_SUB}
        </p>
        <div className="hero-fade md:col-span-2 md:col-start-11 flex md:justify-end items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-white/50">
          <span>Scroll</span>
          <span className="relative h-10 w-px bg-white/20 overflow-hidden">
            <span className="absolute inset-x-0 top-0 h-1/2 bg-white animate-scroll-cue" />
          </span>
        </div>
      </div>
    </section>
  );
}
