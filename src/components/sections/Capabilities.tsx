"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CAPABILITIES } from "@/lib/content";
import SplitReveal from "@/components/motion/SplitReveal";

const STAGE: Record<string, number> = { design: 1, build: 2, ops: 3 };

function DesignArt() {
  return (
    <div className="relative mt-8 w-full max-w-sm aspect-[4/3] border border-dashed border-[#5b7cff]/60">
      {[["-left-1 -top-1"], ["-right-1 -top-1"], ["-left-1 -bottom-1"], ["-right-1 -bottom-1"]].map(([p], i) => (
        <span key={i} className={`absolute ${p} size-2 bg-white border border-[#5b7cff]`} />
      ))}
      <span className="absolute -top-6 left-0 font-mono text-[10px] text-[#5b7cff]">Frame · 1440 × 900</span>
      <div className="absolute inset-6 grid grid-cols-6 gap-2 opacity-60">
        {Array.from({ length: 6 }).map((_, i) => <span key={i} className="bg-[#5b7cff]/15" />)}
      </div>
      <span className="absolute bottom-2 right-2 font-mono text-[10px] text-white/50">gap 8 · pad 24</span>
    </div>
  );
}

function BuildArt() {
  const lines = [
    ["const", " Page = ", "async", " () => {"],
    ["  const", " user = ", "await", " currentUser();"],
    ["  const", " { data } = ", "await", " supabase.from(\"work\")…"],
    ["  return", " <Story data={data} />;", "", ""],
    ["}", "", "", ""],
  ];
  return (
    <pre className="mt-8 w-full max-w-md rounded-lg border border-white/10 bg-white/[0.03] backdrop-blur p-5 font-mono text-[12px] leading-6 text-white/70 overflow-hidden">
      {lines.map((l, i) => (
        <div key={i} className="build-line">
          <span className="text-white/25 mr-4">{i + 1}</span>
          <span className="text-[#c792ea]">{l[0]}</span>{l[1]}<span className="text-[#c792ea]">{l[2]}</span>{l[3]}
        </div>
      ))}
    </pre>
  );
}

function OpsArt() {
  const log = [
    "▲ Building…",
    "✓ Compiled successfully",
    "✓ Type-checked",
    "✓ Generated static pages (5/5)",
    "✓ Deployed to production",
  ];
  return (
    <div className="mt-8 w-full max-w-md rounded-lg border border-white/10 bg-black/60 p-5 font-mono text-[12px] leading-6">
      {log.map((l, i) => (
        <div key={i} className={`ops-line ${l.startsWith("✓") ? "text-emerald-400" : "text-white/60"}`}>{l}</div>
      ))}
      <div className="mt-2 text-[#ff9e5b]">● live · 99.9% uptime</div>
    </div>
  );
}

export default function Capabilities() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".cap-panel").forEach((p) => {
        gsap.from(p.querySelectorAll(".build-line, .ops-line, .cap-item"), {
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
          className="cap-panel relative min-h-[100dvh] grid md:grid-cols-2 items-center px-5 md:px-10 py-24"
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
            {c.key === "design" && <DesignArt />}
            {c.key === "build" && <BuildArt />}
            {c.key === "ops" && <OpsArt />}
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
