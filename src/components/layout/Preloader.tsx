"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const STEPS = ["loading grids", "setting type", "compiling", "deploying", "ready"];

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const finish = () => {
      document.documentElement.dataset.loaded = "1";
      window.dispatchEvent(new Event("preloader:done"));
      setGone(true);
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || sessionStorage.getItem("seen-preloader")) {
      finish();
      return;
    }
    sessionStorage.setItem("seen-preloader", "1");
    document.documentElement.style.overflow = "hidden";

    const obj = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        document.documentElement.style.overflow = "";
        finish();
      },
    });
    tl.to(obj, { v: 100, duration: 1.6, ease: "power2.inOut", onUpdate: () => setN(Math.round(obj.v)) })
      .to(".pl-num", { scale: 0.02, opacity: 0, duration: 0.45, ease: "power4.in" })
      .to(".pl-meta", { opacity: 0, duration: 0.3 }, "<")
      .to(root.current, { clipPath: "inset(0 0 100% 0)", duration: 0.8, ease: "expo.inOut" }, "-=0.1");

    const skip = () => tl.progress(1);
    window.addEventListener("keydown", skip, { once: true });
    return () => {
      tl.kill();
      window.removeEventListener("keydown", skip);
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (gone) return null;
  const step = STEPS[Math.min(STEPS.length - 1, Math.floor(n / 21))];

  return (
    <div
      ref={root}
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[100] bg-ink text-white flex items-center justify-center"
      style={{ clipPath: "inset(0 0 0% 0)" }}
    >
      <div className="pl-num font-serif text-gold text-[28vw] md:text-[18vw] leading-none tabular-nums">{n}</div>
      <div className="pl-meta absolute bottom-8 left-6 right-6 flex justify-between font-mono text-xs uppercase tracking-widest text-white/50">
        <span>{step}…</span>
        <span>Charan R — Portfolio ©{new Date().getFullYear()}</span>
      </div>
    </div>
  );
}
