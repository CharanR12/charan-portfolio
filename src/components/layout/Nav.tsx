"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import Clock from "./Clock";
import { scrollToId } from "./SmoothScroll";
import { CONTACT } from "@/lib/content";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "capabilities", label: "Capabilities" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const overlay = useRef<HTMLDivElement>(null);
  const path = usePathname();
  const home = path === "/";
  const [onLight, setOnLight] = useState(false);

  // switch nav to ink when it sits over a light (gold) section
  useEffect(() => {
    const check = () => {
      const el = document.elementsFromPoint(window.innerWidth / 2, 30).find((e) => e.closest("section"));
      setOnLight(!!el?.closest("[data-nav='light']"));
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [path]);

  useEffect(() => {
    const el = overlay.current;
    if (!el) return;
    if (open) {
      gsap.set(el, { display: "flex" });
      gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "expo.inOut" });
      gsap.fromTo(el.querySelectorAll(".menu-item"), { yPercent: 110 }, { yPercent: 0, stagger: 0.06, duration: 0.8, delay: 0.25, ease: "expo.out" });
      window.__lenis?.stop();
    } else {
      gsap.to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.6, ease: "expo.inOut", onComplete: () => { gsap.set(el, { display: "none" }); } });
      window.__lenis?.start();
    }
  }, [open]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    setTimeout(() => scrollToId(id), 450);
  };

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-[60] flex items-center justify-between px-5 md:px-10 py-5 transition-colors duration-300 ${onLight && !open ? "text-ink" : "text-white"}`}>
        <Link href="/" className="font-serif text-2xl leading-none" data-cursor="Home">Charan R</Link>
        <div className="hidden md:flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest">
          <span className="size-1.5 rounded-full bg-gold animate-pulse" />
          <span>Available</span>
          <span className="opacity-40">·</span>
          <Clock />
        </div>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="site-menu"
          className="font-mono text-xs uppercase tracking-widest flex items-center gap-3"
        >
          <span>{open ? "Close" : "Menu"}</span>
          <span className="relative w-6 h-2">
            <span className={`absolute left-0 right-0 h-px bg-current transition-transform duration-500 ${open ? "top-1 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 right-0 h-px bg-current transition-transform duration-500 ${open ? "top-1 -rotate-45" : "top-2"}`} />
          </span>
        </button>
      </header>

      <div
        id="site-menu"
        ref={overlay}
        className="fixed inset-0 z-[55] bg-ink text-white hidden flex-col justify-between px-5 md:px-10 pt-28 pb-8"
        style={{ clipPath: "inset(0 0 100% 0)" }}
        aria-hidden={!open}
      >
        <nav className="flex flex-col">
          {LINKS.map((l, i) => (
            <div key={l.id} className="overflow-hidden border-b border-white/10">
              {home ? (
                <button
                  onClick={() => go(l.id)}
                  tabIndex={open ? 0 : -1}
                  className="menu-item group flex w-full items-baseline gap-6 py-3 text-left font-serif text-[14vw] md:text-[8vw] leading-[0.95]"
                >
                  <span className="font-mono text-xs text-white/40">0{i + 1}</span>
                  <span className="transition-transform duration-500 group-hover:translate-x-4 group-hover:text-gold">{l.label}</span>
                </button>
              ) : (
                <Link
                  href={`/#${l.id}`}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  className="menu-item group flex items-baseline gap-6 py-3 font-serif text-[14vw] md:text-[8vw] leading-[0.95]"
                >
                  <span className="font-mono text-xs text-white/40">0{i + 1}</span>
                  <span className="transition-transform duration-500 group-hover:translate-x-4 group-hover:text-gold">{l.label}</span>
                </Link>
              )}
            </div>
          ))}
        </nav>
        <div className="flex flex-wrap justify-between gap-4 font-mono text-xs uppercase tracking-widest text-white/50">
          <a href={`mailto:${CONTACT.email}`} tabIndex={open ? 0 : -1}>{CONTACT.email}</a>
          <div className="flex gap-6">
            {CONTACT.links.map((l) => (
              <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>{l.name}</a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
