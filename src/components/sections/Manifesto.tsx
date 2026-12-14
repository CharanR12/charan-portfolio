"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MANIFESTO } from "@/lib/content";

export default function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".mf-word",
        { opacity: 0.12 },
        {
          opacity: 1, stagger: 0.1, ease: "none",
          scrollTrigger: { trigger: ".mf-sticky", start: "top top", end: () => `+=${window.innerHeight * 1.6}`, scrub: true },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="manifesto" data-stage="1" data-opacity="1" data-shift="1" className="relative h-[260vh]">
      <div className="mf-sticky sticky top-0 h-[100dvh] flex flex-col justify-center px-5 md:px-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-[var(--gold)] mb-8">(01) — Pixels</p>
        <h2 className="font-serif text-white text-[11vw] md:text-[7.2vw] leading-[0.95] tracking-[0.01em] max-w-[14ch]">
          {MANIFESTO.map((line, li) => (
            <span key={li} className={`block ${li === 1 ? "text-gold md:pl-[1.5em]" : ""} ${li === 2 ? "md:pl-[0.6em]" : ""}`}>
              {line.split(" ").map((w, wi) => (
                <span key={wi} className="mf-word inline-block mr-[0.25em]">{w}</span>
              ))}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
