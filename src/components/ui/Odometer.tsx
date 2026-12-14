"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Rolling digit columns that spin to `value` when scrolled into view. null → "—". */
export default function Odometer({ value, className = "" }: { value: number | null; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const digits = value === null ? null : String(value).split("");

  useEffect(() => {
    if (!digits || !ref.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".odo-col").forEach((col, i) => {
        const d = Number(col.dataset.d);
        // column holds 0-9 three times; spin two full turns, land on d
        if (reduce) { gsap.set(col, { yPercent: (-d * 100) / 30 }); return; }
        gsap.fromTo(col, { yPercent: 0 }, {
          yPercent: (-(20 + d) * 100) / 30, duration: 2.2 + i * 0.25, ease: "power4.out",
          scrollTrigger: { trigger: ref.current, start: "top 85%" },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, [digits]);

  if (!digits) return <span className={`opacity-25 ${className}`} title="Placeholder">00</span>;
  return (
    <span ref={ref} className={`inline-flex overflow-hidden leading-none h-[1em] ${className}`} aria-label={String(value)}>
      {digits.map((d, i) => (
        <span key={i} aria-hidden="true" className="odo-col flex flex-col" data-d={d}>
          {Array.from({ length: 30 }).map((_, k) => <span key={k} className="h-[1em]">{k % 10}</span>)}
        </span>
      ))}
    </span>
  );
}
