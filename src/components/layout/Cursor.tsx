"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

/** Dot + ring cursor. Any element with data-cursor="Label" shows that label. */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    document.documentElement.classList.add("has-cursor");

    const xD = gsap.quickTo(dot.current, "x", { duration: 0.1, ease: "power3" });
    const yD = gsap.quickTo(dot.current, "y", { duration: 0.1, ease: "power3" });
    const xR = gsap.quickTo(ring.current, "x", { duration: 0.45, ease: "power3" });
    const yR = gsap.quickTo(ring.current, "y", { duration: 0.45, ease: "power3" });

    const move = (e: PointerEvent) => {
      document.documentElement.classList.add("cursor-moved");
      xD(e.clientX); yD(e.clientY); xR(e.clientX); yR(e.clientY);
      const t = (e.target as HTMLElement)?.closest<HTMLElement>("[data-cursor], a, button");
      const l = t?.dataset.cursor ?? "";
      setLabel(l);
      ring.current?.classList.toggle("is-hover", !!t);
    };
    const down = () => gsap.to(ring.current, { scale: 0.8, duration: 0.15 });
    const up = () => gsap.to(ring.current, { scale: 1, duration: 0.3 });
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.classList.remove("has-cursor", "cursor-moved");
    };
  }, []);

  return (
    <div aria-hidden="true" className="cursor-root">
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className={`cursor-ring ${label ? "has-label" : ""}`}>
        <span>{label}</span>
      </div>
    </div>
  );
}
