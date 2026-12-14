import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PROJECTS } from "@/lib/content";
import ProjectArt from "@/components/ui/ProjectArt";
import SplitReveal from "@/components/motion/SplitReveal";
import ScrollTop from "@/components/layout/ScrollTop";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.outcome } : {};
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = PROJECTS.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const p = PROJECTS[i];
  const next = PROJECTS[(i + 1) % PROJECTS.length];

  return (
    <main id="main" className="relative z-10 bg-ink text-white">
      <ScrollTop />
      <header className="px-5 md:px-10 pt-36 pb-12">
        <Link href="/#work" className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/50 hover:text-white">← All work</Link>
        <SplitReveal as="h1" immediate delay={0.4} className="mt-8 font-serif text-[18vw] md:text-[11vw] leading-[0.85] tracking-[0.01em]">
          {p.title}
        </SplitReveal>
        <dl className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-white/15 pt-6 text-sm">
          <div><dt className="font-mono text-[11px] uppercase tracking-widest text-white/40">Role</dt><dd className="mt-1">{p.role}</dd></div>
          <div><dt className="font-mono text-[11px] uppercase tracking-widest text-white/40">Year</dt><dd className="mt-1">{p.year}</dd></div>
          <div className="col-span-2"><dt className="font-mono text-[11px] uppercase tracking-widest text-white/40">Outcome</dt><dd className="mt-1">{p.outcome}</dd></div>
        </dl>
      </header>

      <div className="relative mx-5 md:mx-10 aspect-[16/9] overflow-hidden rounded-xl">
        <ProjectArt color={p.color} label={p.title} />
      </div>

      <section className="px-5 md:px-10 py-32 grid md:grid-cols-12 gap-8">
        <p className="md:col-span-3 font-mono text-[11px] uppercase tracking-[0.25em] text-white/50">01 — Problem</p>
        <SplitReveal className="md:col-span-8 font-serif text-4xl md:text-6xl leading-[1.05]">{p.problem}</SplitReveal>
      </section>

      <section className="px-5 md:px-10 pb-32">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/50 mb-10">02 — Pixel to production</p>
        <ol className="grid md:grid-cols-3 gap-6">
          {p.process.map((s, k) => (
            <li key={s.stage} className="rounded-xl border border-white/10 p-6 min-h-64 flex flex-col justify-between"
              style={{ background: k === 0 ? "transparent" : k === 1 ? `${p.color}18` : `${p.color}33` }}>
              <span className="font-mono text-xs text-white/50">0{k + 1}</span>
              <div>
                <h3 className={`font-serif text-4xl ${k === 0 ? "text-transparent [-webkit-text-stroke:1px_white]" : ""}`}>{s.stage}</h3>
                <p className="mt-3 text-white/60">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="px-5 md:px-10 pb-32 grid md:grid-cols-12 gap-8">
        <p className="md:col-span-3 font-mono text-[11px] uppercase tracking-[0.25em] text-white/50">03 — Decisions</p>
        <ul className="md:col-span-8 divide-y divide-white/10 border-y border-white/10">
          {p.decisions.map((d, k) => (
            <li key={k} className="py-6 flex gap-6 text-xl md:text-2xl"><span className="font-mono text-xs text-white/40 pt-2">0{k + 1}</span>{d}</li>
          ))}
        </ul>
      </section>

      <section className="px-5 md:px-10 pb-32 grid md:grid-cols-12 gap-8">
        <p className="md:col-span-3 font-mono text-[11px] uppercase tracking-[0.25em] text-white/50">04 — Result</p>
        <SplitReveal className="md:col-span-8 font-serif text-gold text-4xl md:text-6xl leading-[1.05] text-[var(--gold)]">{p.result}</SplitReveal>
      </section>

      <Link href={`/work/${next.slug}`} data-cursor="Next" className="group block border-t border-white/15 px-5 md:px-10 py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/50">Next project</p>
        <p className="mt-4 font-serif text-[16vw] md:text-[10vw] leading-[0.85] tracking-[0.01em] transition-all duration-700 group-hover:text-gold group-hover:translate-x-6">
          {next.title} →
        </p>
      </Link>
    </main>
  );
}
