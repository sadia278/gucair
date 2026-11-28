import type { Metadata } from "next";
import Button from "@/components/Button";
import Icon, { type IconName } from "@/components/Icon";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About Us",
  description: "Mission, vision, values and objectives of the consortium.",
};

const wrap = "mx-auto max-w-7xl px-4 sm:px-6";

const values: { icon: IconName; title: string; text: string }[] = [
  { icon: "people", title: "People first", text: "Technology should support teachers and students, not replace their judgement." },
  { icon: "shield", title: "Responsibility", text: "We consider privacy, fairness and academic integrity from the start." },
  { icon: "book", title: "Openness", text: "We share methods and materials so more institutions can benefit." },
  { icon: "compass", title: "Local relevance", text: "Global ideas must fit local languages, budgets and needs." },
];

const objectives = [
  "Strengthen AI literacy among students, teachers and staff.",
  "Help universities measure and improve their AI readiness.",
  "Encourage joint research between institutions in different regions.",
  "Develop adaptable guidance for responsible AI adoption.",
];

export default function About() {
  return (
    <>
      <PageHero title="About the consortium" text="Helping universities prepare for artificial intelligence together, with care for people and evidence." />

      <section className={`${wrap} grid gap-6 py-20 lg:grid-cols-2`}>
        <div className="rounded-3xl bg-gradient-to-br from-navy to-royal p-8 text-white sm:p-12">
          <h2 className="text-3xl font-semibold">Our mission</h2>
          <p className="mt-5 text-lg text-slate-200">To help universities teach, research and govern well in an age of AI by learning from one another.</p>
        </div>
        <div className="rounded-3xl bg-gradient-to-br from-teal to-navy p-8 text-white sm:p-12">
          <h2 className="text-3xl font-semibold">Our vision</h2>
          <p className="mt-5 text-lg text-slate-200">A higher education community where every institution can use AI confidently, fairly and responsibly.</p>
        </div>
      </section>

      <section className="bg-mist py-20">
        <div className={wrap}>
          <SectionHeading title="What we value" />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <li key={v.title} className="rounded-2xl border border-slate-200 bg-white p-7">
                <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-royal to-teal text-white"><Icon name={v.icon} className="size-7" /></span>
                <h3 className="mt-6 text-xl font-semibold text-navy">{v.title}</h3>
                <p className="mt-3 text-slate-600">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${wrap} grid gap-12 py-20 lg:grid-cols-2`}>
        <div>
          <SectionHeading title="Our objectives" text="Four goals guide the programs, research and events of the consortium." />
          <div className="mt-8"><Button href="/programs" variant="dark">See our programs</Button></div>
        </div>
        <ul className="space-y-4">
          {objectives.map((o) => (
            <li key={o} className="flex items-center gap-4 rounded-2xl border border-slate-200 p-5 text-lg">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-teal/10 text-teal"><Icon name="arrow" className="size-5" /></span>
              {o}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
