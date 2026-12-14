"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMPACT, SHOW_IMPACT } from "@/lib/content";

export default function Impact() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".impact-num").forEach((el) => {
        const end = Number(el.dataset.value);
        const o = { v: 0 };
        gsap.to(o, {
          v: end, duration: 1.8, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => { el.textContent = String(Math.round(o.v)); },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);
  if (!SHOW_IMPACT) return null;
  return (
    <section ref={root} data-stage="0" data-opacity="0" data-shift="1" className="bg-[#0b0b0b] px-5 md:px-10 py-32 border-t border-white/10">
      <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/50 mb-12">(04) — In numbers</p>
      <div className="grid md:grid-cols-3 gap-12">
        {IMPACT.map((m) => (
          <div key={m.label} className="border-t border-white/15 pt-6">
            <div className="font-serif text-white text-[24vw] md:text-[10vw] leading-none tracking-[-0.03em]">
              <span className="impact-num tabular-nums" data-value={m.value}>{m.value}</span>
              <span className="text-[#ff9e5b]">{m.suffix}</span>
            </div>
            <p className="mt-3 text-white/60">{m.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
