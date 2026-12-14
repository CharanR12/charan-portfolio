import { ABOUT } from "@/lib/content";
import SplitReveal from "@/components/motion/SplitReveal";

export default function About() {
  return (
    <section id="about" className="bg-gold text-ink px-4 md:px-10 py-28 md:py-40">
      <div className="max-w-6xl mx-auto">
        <SplitReveal as="h2" className="text-center font-medium tracking-tight leading-[0.95] text-[12vw] md:text-[6vw]">
          {ABOUT.statement}
        </SplitReveal>
        <div className="mt-20 grid md:grid-cols-2 gap-12">
          <p className="text-xl md:text-2xl leading-snug">{ABOUT.bio}</p>
          <dl className="border-t border-ink/25">
            {ABOUT.facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[140px_1fr] py-4 border-b border-ink/25">
                <dt className="font-mono text-[11px] uppercase tracking-widest text-ink/60 pt-1">{k}</dt>
                <dd className="text-lg">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
