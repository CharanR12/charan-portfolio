"use client";

import { useState } from "react";
import { CONTACT } from "@/lib/content";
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
    <section id="contact" className="min-h-[100dvh] flex flex-col px-4 md:px-10 pt-28 pb-28">
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">Contact</p>
        <SplitReveal as="h2" className="mt-6 uppercase font-medium tracking-tight leading-[0.9] text-gold text-[15vw] md:text-[8vw]">
          {CONTACT.headline.join(" ")}
        </SplitReveal>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <button onClick={copy} className="flex items-center gap-3 rounded-xl bg-gold pl-2 pr-5 py-2 text-ink font-medium hover:bg-[#f5d78e] transition-colors">
            <span className="grid place-items-center size-9 rounded-lg bg-ink text-gold font-serif text-xl leading-none">+</span>
            {copied ? "Email copied ✓" : CONTACT.email}
          </button>
          <a href={CONTACT.resume} className="rounded-xl border border-gold/40 px-5 py-3 text-gold hover:bg-gold/10 transition-colors">Résumé ↗</a>
        </div>
        <span aria-live="polite" className="sr-only">{copied ? "Email copied to clipboard" : ""}</span>
      </div>
      <footer className="grid gap-4 md:grid-cols-3 items-end border-t border-white/10 pt-6 font-mono text-[11px] uppercase tracking-widest text-white/50">
        <div className="flex gap-6">
          {CONTACT.links.map((l) => <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-gold">{l.name}</a>)}
        </div>
        <p className="md:text-center">India · <Clock className="text-gold" /></p>
        <p className="md:text-right">© {new Date().getFullYear()} Charan R</p>
      </footer>
    </section>
  );
}
