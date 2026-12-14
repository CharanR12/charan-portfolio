"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/** Lines slide up from a mask when scrolled into view. */
export default function SplitReveal({
  as: Tag = "p",
  children,
  className = "",
  delay = 0,
  immediate = false,
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let split: SplitText | undefined;
    const ctx = gsap.context(() => {
      split = new SplitText(el, { type: "lines", mask: "lines", linesClass: "split-line" });
      gsap.from(split.lines, {
        yPercent: 110,
        duration: 1.1,
        stagger: 0.08,
        ease: "expo.out",
        delay,
        scrollTrigger: immediate ? undefined : { trigger: el, start: "top 88%" },
      });
    });
    return () => { ctx.revert(); split?.revert(); };
  }, [delay, immediate]);
  return <Tag ref={ref} className={className}>{children}</Tag>;
}
