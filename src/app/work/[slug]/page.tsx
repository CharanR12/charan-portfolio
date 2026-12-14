import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PROJECTS } from "@/lib/content";
import SplitReveal from "@/components/motion/SplitReveal";
import ScrollTop from "@/components/layout/ScrollTop";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = PROJECTS.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const p = PROJECTS[i];
  const next = PROJECTS[(i + 1) % PROJECTS.length];

  return (
    <main id="main" className="pb-24">
      <ScrollTop />
      <header className="px-4 md:px-10 pt-16 pb-12 max-w-6xl mx-auto">
        <Link href="/#work" className="font-mono text-xs uppercase tracking-[0.2em] text-white/50 hover:text-gold">← All work</Link>
        <p className="mt-10 font-serif text-gold text-6xl">{p.n}</p>
        <SplitReveal as="h1" immediate delay={0.3} className="mt-2 uppercase font-medium tracking-tight leading-[0.9] text-gold text-[15vw] md:text-[8vw]">
          {p.title}
        </SplitReveal>
        <dl className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-6 border-t border-white/10 pt-6">
          <div><dt className="font-mono text-[11px] uppercase tracking-widest text-white/40">Role</dt><dd className="mt-1">{p.role}</dd></div>
          <div><dt className="font-mono text-[11px] uppercase tracking-widest text-white/40">Year</dt><dd className="mt-1">{p.year}</dd></div>
          <div className="col-span-2 md:col-span-1"><dt className="font-mono text-[11px] uppercase tracking-widest text-white/40">Summary</dt><dd className="mt-1">{p.summary}</dd></div>
        </dl>
      </header>

      <div className="mx-4 md:mx-10 aspect-[16/9] rounded-2xl grid place-items-center" style={{ background: `linear-gradient(135deg, ${p.tone}, #0e0d0b)` }}>
        <span className="font-mono text-xs uppercase tracking-widest text-white/70">Cover image placeholder</span>
      </div>

      <section className="light-grad mt-24 px-4 md:px-10 py-28">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-8">
          <p className="md:col-span-3 font-mono text-xs uppercase tracking-[0.2em] text-ink/60">The problem</p>
          <SplitReveal className="md:col-span-9 text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">{p.problem}</SplitReveal>
        </div>
      </section>

      <section className="px-4 md:px-10 py-28 max-w-6xl mx-auto">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold">Process</p>
        <ol className="mt-10 grid md:grid-cols-3 gap-2">
          {p.process.map((s, k) => (
            <li key={s.stage} className="tile p-6 min-h-60 flex flex-col justify-between">
              <span className="font-serif text-gold text-4xl">.0{k + 1}</span>
              <div>
                <h3 className="text-2xl uppercase font-medium text-gold">{s.stage}</h3>
                <p className="mt-2 text-white/70">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-gold text-ink px-4 md:px-10 py-28">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-8">
          <p className="md:col-span-3 font-mono text-xs uppercase tracking-[0.2em] text-ink/60">Result</p>
          <SplitReveal className="md:col-span-9 text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">{p.result}</SplitReveal>
        </div>
      </section>

      <Link href={`/work/${next.slug}`} className="group block px-4 md:px-10 py-24 max-w-6xl mx-auto">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">Next project</p>
        <p className="mt-4 uppercase font-medium tracking-tight leading-[0.9] text-[13vw] md:text-[7vw] text-white group-hover:text-gold transition-colors">
          {next.title} →
        </p>
      </Link>
    </main>
  );
}
