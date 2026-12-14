"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS } from "@/lib/content";
import PixelIcon from "@/components/ui/PixelIcon";
import SplitReveal from "@/components/motion/SplitReveal";

export default function Process() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".step").forEach((s) => {
        // icon pixels switch on in random order
        gsap.from(s.querySelectorAll(".px.bg-gold"), {
          opacity: 0, duration: 0.01, stagger: { each: 0.025, from: "random" },
          scrollTrigger: { trigger: s, start: "top 70%" },
        });
        gsap.from(s.querySelectorAll(".step-text > *"), {
          opacity: 0, y: 24, duration: 0.8, stagger: 0.08, ease: "power3.out",
          scrollTrigger: { trigger: s, start: "top 75%" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="process" className="px-4 md:px-10 py-28 md:py-40">
      <header className="text-center max-w-3xl mx-auto">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">{PROCESS.label}</p>
        <SplitReveal as="h2" className="mt-6 text-gold uppercase font-medium tracking-tight leading-[0.92] text-[13vw] md:text-[6.5vw]">
          {PROCESS.title}
        </SplitReveal>
        <p className="mt-8 text-lg md:text-xl text-white/80 max-w-xl mx-auto">{PROCESS.text}</p>
      </header>

      <div className="mt-24 md:mt-40 flex flex-col gap-28 md:gap-40 max-w-6xl mx-auto">
        {PROCESS.steps.map((s, i) => (
          <article key={s.n} className={`step grid md:grid-cols-2 gap-10 md:gap-20 items-center ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
            <div className="step-text">
              <p className="font-serif text-gold text-6xl md:text-7xl">{s.n}</p>
              <h3 className="mt-3 text-gold uppercase font-medium tracking-tight text-5xl md:text-6xl leading-[0.95]">{s.title}</h3>
              <p className="mt-6 text-lg text-white/70 max-w-md">{s.text}</p>
              <ul className="mt-6 space-y-2 font-mono text-xs uppercase tracking-widest text-white/60">
                {s.points.map((p) => <li key={p} className="flex gap-3"><span className="text-gold">▪</span>{p}</li>)}
              </ul>
            </div>
            <div className="tile aspect-square max-w-md w-full mx-auto p-10 md:p-14 grid place-items-center">
              <PixelIcon name={s.icon} className="w-full" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
