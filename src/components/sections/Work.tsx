"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS } from "@/lib/content";
import ProjectArt from "@/components/ui/ProjectArt";

export default function Work() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".work-card");
      cards.forEach((card, i) => {
        if (i < cards.length - 1) {
          gsap.to(card.querySelector(".work-inner"), {
            scale: 0.9, opacity: 0.35, filter: "blur(4px)", ease: "none",
            scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top top", scrub: true },
          });
        }
        gsap.fromTo(card.querySelector(".work-art"), { scale: 1.25 }, {
          scale: 1, ease: "none",
          scrollTrigger: { trigger: card, start: "top bottom", end: "top top", scrub: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const tilt = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget.querySelector<HTMLElement>(".work-art-wrap");
    if (!el) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(el, { rotateY: x * 8, rotateX: -y * 8, duration: 0.6, ease: "power3.out" });
  };
  const reset = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget.querySelector<HTMLElement>(".work-art-wrap");
    if (el) gsap.to(el, { rotateY: 0, rotateX: 0, duration: 0.8, ease: "power3.out" });
  };

  return (
    <section ref={root} id="work" data-stage="0" data-opacity="0" data-shift="1" className="relative bg-[#0b0b0b]">
      <div className="px-5 md:px-10 pt-32 pb-16 flex items-end justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/50 mb-4">(03) — Production</p>
          <h2 className="font-serif text-white text-[16vw] md:text-[9vw] leading-[0.85] tracking-[-0.03em]">
            Selected <span className="italic text-white/50">work</span>
          </h2>
        </div>
        <span className="font-mono text-xs text-white/50">({String(PROJECTS.length).padStart(2, "0")})</span>
      </div>

      {PROJECTS.map((p, i) => (
        <article key={p.slug} className="work-card sticky top-0 h-[100dvh] flex items-center px-5 md:px-10">
          <div className="work-inner w-full origin-top">
            <Link
              href={`/work/${p.slug}`}
              data-cursor="View case"
              onPointerMove={tilt}
              onPointerLeave={reset}
              className="group block"
              style={{ perspective: "1200px" }}
            >
              <div className="flex items-baseline justify-between border-t border-white/15 pt-4 mb-4 text-white">
                <span className="font-mono text-xs text-white/50">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-serif text-4xl md:text-6xl transition-all duration-500 group-hover:italic">{p.title}</h3>
                <span className="font-mono text-xs text-white/50">{p.year}</span>
              </div>
              <div className="work-art-wrap relative overflow-hidden rounded-xl h-[62vh] md:h-[68vh]" style={{ transformStyle: "preserve-3d" }}>
                <div className="work-art absolute inset-0">
                  <ProjectArt color={p.color} label={p.title} />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-8 flex flex-wrap items-end justify-between gap-4 bg-gradient-to-t from-black/70 to-transparent">
                  <div>
                    <p className="text-white/60 text-xs font-mono uppercase tracking-widest">{p.role}</p>
                    <p className="text-white text-lg md:text-2xl mt-1">{p.outcome}</p>
                  </div>
                  <ul className="flex gap-2">
                    {p.tags.map((t) => (
                      <li key={t} className="rounded-full bg-white/10 backdrop-blur px-3 py-1 text-xs text-white">{t}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Link>
          </div>
        </article>
      ))}
    </section>
  );
}
