"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT } from "@/lib/content";
import SplitReveal from "@/components/motion/SplitReveal";

export default function About() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".about-photo", { clipPath: "inset(100% 0 0 0)" }, {
        clipPath: "inset(0% 0 0 0)", ease: "expo.inOut", duration: 1.6,
        scrollTrigger: { trigger: ".about-photo", start: "top 80%" },
      });
      gsap.fromTo(".about-photo img", { scale: 1.3, yPercent: 8 }, {
        scale: 1, yPercent: 0, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="about" data-nav="light" data-stage="0" data-opacity="0" data-shift="1" className="relative bg-gold text-ink px-5 md:px-10 py-32">
      <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-black/50 mb-12">(05) — The person</p>
      <div className="grid md:grid-cols-12 gap-10 items-end">
        <div className="about-photo relative md:col-span-5 aspect-[4/5] overflow-hidden rounded-xl bg-ink/10">
          <Image src="/Color.png" alt="Portrait of Charan R" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover object-top" />
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <SplitReveal as="h2" className="font-serif text-[12vw] md:text-[6vw] leading-[0.9] tracking-[0.01em]">
            Between Figma and <span className="text-white">production.</span>
          </SplitReveal>
          <p className="mt-8 text-lg leading-relaxed text-black/70 max-w-lg">{ABOUT.bio}</p>
          <p className="mt-4 text-black/50 max-w-lg">{ABOUT.personal}</p>
          <p className="mt-10 font-mono text-xs uppercase tracking-widest text-black/60">{ABOUT.location}</p>
        </div>
      </div>
    </section>
  );
}
