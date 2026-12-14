"use client";

import { useState } from "react";
import { CONTACT } from "@/lib/content";
import Magnetic from "@/components/motion/Magnetic";
import SplitReveal from "@/components/motion/SplitReveal";
import Clock from "@/components/layout/Clock";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };

  return (
    <section id="contact" data-stage="0" data-opacity="1" data-shift="1" className="relative min-h-[100dvh] flex flex-col justify-between px-5 md:px-10 pt-32 pb-8">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/50 mb-8">(06) — Your turn</p>
        <SplitReveal as="h2" className="font-serif text-white text-[17vw] md:text-[9vw] leading-[0.85] tracking-[-0.03em] md:max-w-[50vw]">
          Let&apos;s build <span className="italic">something.</span>
        </SplitReveal>
        <div className="mt-12 flex flex-wrap items-center gap-6">
          <Magnetic>
            <button
              onClick={copy}
              data-cursor={copied ? "Copied" : "Copy"}
              className="rounded-full bg-white text-black px-8 py-5 text-base md:text-lg font-medium hover:bg-[#ff9e5b] transition-colors"
            >
              {copied ? "Email copied ✓" : CONTACT.email}
            </button>
          </Magnetic>
          <Magnetic>
            <a href={CONTACT.resume} className="rounded-full border border-white/30 text-white px-8 py-5 text-base md:text-lg hover:bg-white hover:text-black transition-colors">
              Résumé ↗
            </a>
          </Magnetic>
        </div>
        <span aria-live="polite" className="sr-only">{copied ? "Email copied to clipboard" : ""}</span>
      </div>

      <footer className="mt-24 grid gap-6 md:grid-cols-3 items-end border-t border-white/15 pt-6 font-mono text-[11px] uppercase tracking-widest text-white/50">
        <div className="flex gap-6">
          {CONTACT.links.map((l) => (
            <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">{l.name}</a>
          ))}
        </div>
        <div className="md:text-center">Local time · <Clock /></div>
        <div className="md:text-right">Designed in Figma · Built with Next.js</div>
      </footer>
    </section>
  );
}
