"use client";

import { Canvas } from "@react-three/fiber";
import { useCallback, useEffect, useState } from "react";
import Particles, { type StoryState } from "./Particles";

/**
 * Reads [data-stage] sections from the DOM each frame and blends between
 * them based on where they sit in the viewport. Sections declare:
 *   data-stage="0..3"  data-opacity="0..1"  data-shift="-1..1"
 */
function readStory(): StoryState {
  const els = Array.from(document.querySelectorAll<HTMLElement>("[data-stage]"));
  const vh = window.innerHeight;
  const anchor = vh * 0.5;
  let cur = 0;
  for (let i = 0; i < els.length; i++) {
    if (els[i].getBoundingClientRect().top <= anchor) cur = i;
  }
  const a = els[cur];
  const b = els[cur + 1];
  const val = (el: HTMLElement, key: string, d: number) => {
    const v = el.dataset[key];
    return v === undefined ? d : parseFloat(v);
  };
  if (!a) return { stage: 0, opacity: 1, shiftX: 0 };
  let t = 0;
  if (b) {
    const rb = b.getBoundingClientRect();
    // start blending as the next section's top enters the lower 40% of the screen
    t = Math.min(1, Math.max(0, (vh * 0.9 - rb.top) / (vh * 0.4)));
  }
  const mix = (x: number, y: number) => x + (y - x) * t;
  return {
    stage: mix(val(a, "stage", 0), b ? val(b, "stage", 0) : 0),
    opacity: mix(val(a, "opacity", 1), b ? val(b, "opacity", 1) : 1),
    shiftX: mix(val(a, "shift", 0), b ? val(b, "shift", 0) : 0),
  };
}

export default function Scene() {
  // Client-only component (loaded with ssr:false), so window is safe here.
  const [cfg] = useState(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.innerWidth < 768;
    const cores = navigator.hardwareConcurrency || 4;
    const lowEnd = cores <= 4 && mobile;
    return { count: lowEnd ? 3500 : mobile ? 6000 : 12000, motion: !reduce };
  });
  const [ready, setReady] = useState(() => !!document.documentElement.dataset.loaded);

  useEffect(() => {
    const done = () => setReady(true);
    window.addEventListener("preloader:done", done);
    return () => window.removeEventListener("preloader:done", done);
  }, []);

  const read = useCallback(() => {
    const s = readStory();
    return ready ? s : { ...s, opacity: 0 };
  }, [ready]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none" }}
        eventSource={typeof document !== "undefined" ? document.body : undefined}
        eventPrefix="client"
      >
        <Particles count={cfg.count} motion={cfg.motion} read={read} />
      </Canvas>
    </div>
  );
}
