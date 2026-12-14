"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { scrollToId } from "./SmoothScroll";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

/** Floating pill nav at the bottom; highlights the section in view. */
export default function Dock() {
  const path = usePathname();
  const home = path === "/";
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!home) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    LINKS.forEach((l) => { const el = document.getElementById(l.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [home]);

  const go = (id: string) => { setOpen(false); scrollToId(id); };

  const item = (l: (typeof LINKS)[number]) =>
    home ? (
      <button key={l.id} onClick={() => go(l.id)}
        className={`rounded-lg px-4 py-2 text-sm transition-colors ${active === l.id ? "bg-gold/15 text-gold" : "text-white/70 hover:text-white"}`}>
        {l.label}
      </button>
    ) : (
      <Link key={l.id} href={`/#${l.id}`} className="rounded-lg px-4 py-2 text-sm text-white/70 hover:text-white">{l.label}</Link>
    );

  return (
    <nav aria-label="Main" className="fixed bottom-4 inset-x-0 z-50 flex justify-center px-3 pointer-events-none">
      <div className="pointer-events-auto relative flex items-center gap-1 rounded-2xl border border-white/10 bg-[#17150f]/85 backdrop-blur-md p-1.5 shadow-[0_10px_40px_rgba(0,0,0,.5)]">
        <Link href="/" className="rounded-xl bg-ink px-4 py-2 font-serif text-lg text-gold leading-none" aria-label="Charan R — home">
          Charan<span className="text-white/40">.R</span>
        </Link>
        <div className="hidden md:flex items-center gap-1 px-2">{LINKS.map(item)}</div>
        <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="dock-menu"
          className="md:hidden rounded-lg px-3 py-2 text-sm text-white/80">{open ? "Close" : "Menu"}</button>
        <a href={home ? "#contact" : "/#contact"} onClick={(e) => { if (home) { e.preventDefault(); go("contact"); } }}
          className="flex items-center gap-2 rounded-xl bg-gold pl-2 pr-4 py-2 text-ink text-sm font-medium hover:bg-[#f5d78e] transition-colors">
          <span className="grid place-items-center size-6 rounded-md bg-ink text-gold font-serif leading-none">+</span>
          Hire me
        </a>
        {open && (
          <div id="dock-menu" className="md:hidden absolute bottom-full mb-2 left-0 right-0 rounded-2xl border border-white/10 bg-[#17150f] p-2 flex flex-col">
            {LINKS.map(item)}
          </div>
        )}
      </div>
    </nav>
  );
}
