import type { Metadata } from "next";
import Button from "@/components/Button";
import Icon, { type IconName } from "@/components/Icon";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { programDetails, programs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Programs & Initiatives",
  description: "Programs for teachers, students, researchers and university leaders.",
};

const wrap = "mx-auto max-w-7xl px-4 sm:px-6";
const icons: IconName[] = ["people", "book", "flask", "compass"];

const questions = [
  ["Who can take part?", "Each program is designed for a different group: teaching staff, undergraduates, researchers or university leaders."],
  ["Do I need a technical background?", "No. The programs welcome participants from every discipline."],
  ["How do I express interest?", "Use the Contact page and mention the program you are interested in."],
];

export default function Programs() {
  return (
    <>
      <PageHero title="Programs and initiatives" text="Practical ways to build skills, redesign teaching, research together and plan for the future." />

      <nav aria-label="Programs on this page" className={`${wrap} flex flex-wrap gap-3 pt-10`}>
        {programs.map((p, i) => (
          <a key={p.title} href={`#${programDetails[i].id}`} className="rounded-full border border-slate-300 px-5 py-2 font-semibold text-navy hover:border-royal hover:bg-royal hover:text-white">
            {p.title}
          </a>
        ))}
      </nav>

      <div className={`${wrap} space-y-8 py-12`}>
        {programs.map((p, i) => {
          const detail = programDetails[i];
          return (
            <article key={p.title} id={detail.id} className="grid scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 lg:grid-cols-[1fr_1.4fr]">
              <div className="bg-gradient-to-br from-navy to-royal p-8 text-white sm:p-10">
                <span className="grid size-14 place-items-center rounded-2xl bg-cyan text-abyss"><Icon name={icons[i]} className="size-7" /></span>
                <h2 className="mt-6 text-3xl font-semibold">{p.title}</h2>
                <p className="mt-2 font-semibold text-cyan">{p.audience}</p>
                <p className="mt-4 text-slate-200">{p.text}</p>
              </div>
              <div className="p-8 sm:p-10">
                <h3 className="text-xl font-semibold text-navy">What you will do</h3>
                <ul className="mt-4 space-y-3">
                  {detail.activities.map((a) => (
                    <li key={a} className="flex items-center gap-3 text-lg">
                      <Icon name="arrow" className="size-5 shrink-0 text-teal" />{a}
                    </li>
                  ))}
                </ul>
                <p className="mb-7 mt-6 rounded-xl bg-mist p-4"><strong className="text-navy">Outcome:</strong> {detail.outcome}</p>
                <Button href="/contact" variant="dark">Express interest</Button>
              </div>
            </article>
          );
        })}
      </div>

      <section className="bg-mist py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeading title="Common questions" />
          <div className="mt-8 space-y-3">
            {questions.map(([q, a]) => (
              <details key={q} className="rounded-2xl border border-slate-200 bg-white p-5">
                <summary className="cursor-pointer font-semibold text-navy">{q}</summary>
                <p className="mt-3 text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
