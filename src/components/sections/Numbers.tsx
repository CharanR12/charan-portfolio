"use client";

import { NUMBERS } from "@/lib/content";
import Odometer from "@/components/ui/Odometer";
import SplitReveal from "@/components/motion/SplitReveal";

const fmt = (v: number | null, s: string) =>
  v === null ? <span className="opacity-25" title="Placeholder">00</span> : `${v}${s}`;

export default function Numbers() {
  return (
    <section id="numbers" className="light-grad px-3 md:px-10 py-24 md:py-32">
      <div className="grid md:grid-cols-2 gap-4 md:gap-8 max-w-6xl mx-auto">
        <div className="flex flex-col gap-4 md:gap-8">
          <div className="rounded-2xl bg-white p-7 md:p-8 min-h-[280px] flex flex-col justify-between shadow-sm">
            <p className="text-xl md:text-2xl leading-tight max-w-xs">{NUMBERS.card.title}</p>
            <p className="font-serif text-7xl md:text-8xl text-right">{fmt(NUMBERS.card.value, NUMBERS.card.suffix)}</p>
          </div>
          <div className="rounded-2xl bg-ink text-white p-7 md:p-8 min-h-[320px] flex flex-col justify-between">
            <p className="text-xl md:text-2xl leading-tight">{NUMBERS.odometer.title}</p>
            <p className="font-serif text-gold text-[28vw] md:text-[11vw] leading-none flex items-end">
              <Odometer value={NUMBERS.odometer.value} />
              <span className="text-[0.35em] ml-2 mb-[0.1em]">{NUMBERS.odometer.suffix}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-12 md:pl-8">
          <div className="text-center md:mt-16">
            <p className="font-serif text-[40vw] md:text-[16vw] leading-none text-ink">
              <Odometer value={NUMBERS.hero.value} /><span>{NUMBERS.hero.value === null ? "" : NUMBERS.hero.suffix}</span>
            </p>
            <SplitReveal className="mt-4 text-xl md:text-2xl text-ink/70">{NUMBERS.hero.label}</SplitReveal>
          </div>
          <div className="grid grid-cols-2 gap-6 border-t border-ink/15 pt-6">
            {NUMBERS.small.map((s) => (
              <div key={s.label}>
                <p className="font-serif text-5xl md:text-6xl">{fmt(s.value, s.suffix)}</p>
                <p className="mt-2 text-ink/70">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
