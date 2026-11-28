import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ReadinessCheck from "@/components/ReadinessCheck";
import SectionHeading from "@/components/SectionHeading";
import { levels, pillarQuestions, pillars } from "@/lib/content";

export const metadata: Metadata = {
  title: "AI Readiness Framework",
  description: "Six pillars, four readiness levels and a quick self-check for universities.",
};

const wrap = "mx-auto max-w-7xl px-4 sm:px-6";

export default function Framework() {
  return (
    <>
      <PageHero title="AI Readiness Framework" text="Six pillars and four levels that help a university understand where it stands and what to do next." />

      <section className={`${wrap} py-20`}>
        <SectionHeading title="The six pillars" text="Select a pillar to read what it covers." />
        <div className="mt-10 space-y-3">
          {pillars.map((p, i) => (
            <details key={p.title} name="pillar" open={i === 0} className="rounded-2xl border border-slate-200 p-6 open:border-teal open:bg-mist">
              <summary className="cursor-pointer font-display text-xl font-semibold text-navy">{p.title}</summary>
              <p className="mt-4 text-lg text-slate-700">{p.text}</p>
              <p className="mt-3 text-slate-600"><strong className="text-navy">Sign of readiness:</strong> {pillarQuestions[i]}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-abyss py-20 text-white">
        <div className={wrap}>
          <h2 className="text-3xl font-semibold sm:text-4xl">Four readiness levels</h2>
          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {levels.map((l, i) => (
              <li key={l.name} className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <div className="flex gap-1" aria-hidden="true">
                  {levels.map((_, step) => (
                    <span key={step} className={`h-2 flex-1 rounded-full ${step <= i ? "bg-cyan" : "bg-white/15"}`} />
                  ))}
                </div>
                <h3 className="mt-6 text-xl font-semibold">{l.name}</h3>
                <p className="mt-1 font-semibold text-cyan">{l.range}</p>
                <p className="mt-3 text-slate-300">{l.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className={wrap}>
          <SectionHeading title="Check your readiness" text="A quick indicative self-check. Your answers stay in your browser and are not saved." />
          <div className="mt-12"><ReadinessCheck /></div>
        </div>
      </section>
    </>
  );
}
