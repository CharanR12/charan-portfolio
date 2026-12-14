"use client";

import { Canvas } from "@react-three/fiber";
import { useCallback, useEffect, useState } from "react";
import Particles, { type StoryState } from "./Particles";
import { buildStory, type Story } from "./states";
import { loadImage } from "./sampler";

/**
 * Sections declare data-stage (0–4), data-opacity (0–1), data-shift (-1–1).
 * We blend between the section at mid-screen and the next one.
 */
function readStory(): StoryState {
  const els = Array.from(document.querySelectorAll<HTMLElement>("[data-stage]"));
  const vh = window.innerHeight;
  let cur = 0;
  for (let i = 0; i < els.length; i++) if (els[i].getBoundingClientRect().top <= vh * 0.5) cur = i;
  const a = els[cur];
  if (!a) return { stage: 0, opacity: 1, shiftX: 0 };
  const b = els[cur + 1];
  const t = b ? Math.min(1, Math.max(0, (vh * 0.9 - b.getBoundingClientRect().top) / (vh * 0.4))) : 0;
  const v = (el: HTMLElement | undefined, k: string, d: number) => {
    const x = el?.dataset[k];
    return x === undefined ? d : parseFloat(x);
  };
  const mix = (k: string, d: number) => v(a, k, d) + ((b ? v(b, k, d) : v(a, k, d)) - v(a, k, d)) * t;
  return { stage: mix("stage", 0), opacity: mix("opacity", 1), shiftX: mix("shift", 0) };
}

export default function Scene() {
  // Client-only (ssr:false) → window is safe in initialisers.
  const [cfg] = useState(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.innerWidth < 768;
    const cores = navigator.hardwareConcurrency || 4;
    return { count: mobile ? (cores <= 4 ? 7000 : 12000) : 26000, motion: !reduce };
  });
  const [story, setStory] = useState<Story | null>(null);
  const [ready, setReady] = useState(() => !!document.documentElement.dataset.loaded);

  useEffect(() => {
    let alive = true;
    loadImage("/Color.png")
      .then((img) => buildStory(img, cfg.count))
      .then((s) => alive && setStory(s))
      .catch(() => {});
    const done = () => setReady(true);
    window.addEventListener("preloader:done", done);
    return () => { alive = false; window.removeEventListener("preloader:done", done); };
  }, [cfg.count]);

  const read = useCallback(() => {
    const s = readStory();
    return ready ? s : { ...s, opacity: 0 };
  }, [ready]);

  if (!story) return null;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none" }}
        eventSource={document.body}
        eventPrefix="client"
      >
        <Particles story={story} motion={cfg.motion} read={read} />
      </Canvas>
    </div>
  );
}
