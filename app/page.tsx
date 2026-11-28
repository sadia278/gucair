import { existsSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import Button from "@/components/Button";
import GlobeNetwork from "@/components/GlobeNetwork";
import Icon, { type IconName } from "@/components/Icon";
import NewsletterForm from "@/components/NewsletterForm";
import SectionHeading from "@/components/SectionHeading";
import { events, pillars, programs, resources } from "@/lib/content";
import { site } from "@/lib/site";

const wrap = "mx-auto max-w-7xl px-4 sm:px-6";
const pillarIcons: IconName[] = ["compass", "book", "people", "flask", "data", "shield"];
const card = "rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-teal/50 hover:shadow-xl hover:shadow-navy/10";

const highlights: { icon: IconName; title: string; text: string }[] = [
  { icon: "book", title: "AI education", text: "Literacy and skills for every student and teacher." },
  { icon: "flask", title: "Research", text: "Shared questions studied across borders." },
  { icon: "shield", title: "Responsible adoption", text: "Policies that keep people in charge." },
];

// Put a photo at public/hero.jpg to use it as the hero background.
const hasPhoto = existsSync(path.join(process.cwd(), "public", "hero.jpg"));

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-abyss text-white">
        {hasPhoto ? (
          <div className="absolute inset-0 -z-20 bg-cover bg-center" style={{ backgroundImage: "linear-gradient(90deg, rgb(6 20 46 / 0.94), rgb(10 31 68 / 0.6)), url('/hero.jpg')" }} />
        ) : (
          <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_80%_30%,rgb(22_85_192/0.65),transparent_45%),radial-gradient(circle_at_10%_100%,rgb(15_118_110/0.55),transparent_45%)]" />
        )}
        <div className="grid-lines absolute inset-0 -z-10" />

        <div className={`${wrap} grid items-center gap-12 pb-12 pt-16 lg:grid-cols-[1.4fr_1fr] lg:pt-24`}>
          <div className="rise">
            <h1 style={{ textWrap: "wrap" }} className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl sm:leading-[1.12] xl:text-[3.75rem]">
              Global University Consortium <span className="whitespace-nowrap">of AI Readiness</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg text-slate-200 sm:text-xl sm:leading-relaxed">
              Connecting universities to strengthen AI readiness, build capability and shape responsible AI in higher education.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href="/about">Explore Our Mission</Button>
              <Button href="/contact" variant="outline">Join the Consortium</Button>
            </div>
          </div>
          {!hasPhoto && (
            <div className="mx-auto w-full max-w-md drop-shadow-[0_0_60px_rgb(37_115_224/0.45)]">
              <GlobeNetwork />
            </div>
          )}
        </div>

        <ul className={`${wrap} grid gap-4 pb-14 md:grid-cols-3`}>
          {highlights.map((h) => (
            <li key={h.title} className="flex gap-4 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-cyan text-abyss"><Icon name={h.icon} /></span>
              <div>
                <h2 className="text-lg font-semibold">{h.title}</h2>
                <p className="mt-1 text-sm text-slate-300">{h.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${wrap} grid items-center gap-12 py-24 lg:grid-cols-2`}>
        <div>
          <SectionHeading title="About the consortium" />
          <div className="mt-6 space-y-5 text-lg text-slate-600">
            <p>AI is changing how students learn, how teachers assess and how research is done. No university has to work out its response alone.</p>
            <p>Our consortium is a space for institutions to compare approaches, build skills together and keep people at the centre of every decision about technology.</p>
          </div>
          <div className="mt-8"><Button href="/about" variant="dark">Read about us</Button></div>
        </div>
        <ol className="space-y-4 rounded-3xl bg-gradient-to-br from-navy to-royal p-6 text-white sm:p-10">
          {[
            ["Assess", "Find out where your university stands today."],
            ["Plan", "Choose priorities that fit your students and resources."],
            ["Grow", "Learn with peers and review progress every year."],
          ].map(([title, text], i) => (
            <li key={title} className="flex gap-5 rounded-2xl bg-white/10 p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white font-display font-bold text-navy">{i + 1}</span>
              <div>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-1 text-slate-200">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-mist py-24">
        <div className={wrap}>
          <SectionHeading title="Six pillars of AI readiness" text="Readiness is more than buying tools. These six areas show where a university stands and what to improve next." />
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p, i) => (
              <li key={p.title} className={`${card} p-7`}>
                <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-royal to-teal text-white">
                  <Icon name={pillarIcons[i]} className="size-7" />
                </span>
                <h3 className="mt-6 text-xl font-semibold text-navy">{p.title}</h3>
                <p className="mt-3 text-slate-600">{p.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10"><Button href="/framework" variant="dark">View the framework</Button></div>
        </div>
      </section>

      <section className={`${wrap} py-24`}>
        <SectionHeading title="Programs and initiatives" text="Ways for teachers, students, researchers and leaders to take part." />
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {programs.map((p) => (
            <li key={p.title}>
              <Link href="/programs" className={`${card} group flex h-full flex-col p-8`}>
                <span className="self-start rounded-full bg-teal/10 px-4 py-1.5 text-sm font-semibold text-teal">{p.audience}</span>
                <h3 className="mt-5 text-2xl font-semibold text-navy">{p.title}</h3>
                <p className="mb-6 mt-3 text-slate-600">{p.text}</p>
                <span className="mt-auto flex items-center gap-2 font-semibold text-royal">
                  Learn more <Icon name="arrow" className="size-5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="relative isolate overflow-hidden bg-abyss py-24 text-white">
        <div className="grid-lines absolute inset-0 -z-10" />
        <div className={wrap}>
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold sm:text-4xl">Global collaboration, grounded locally</h2>
            <p className="mt-5 text-lg text-slate-300">Universities face different languages, budgets and regulations. Our work links international ideas with local needs, starting from Bangladesh.</p>
          </div>
          <dl className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              ["Learn together", "Open teaching materials and peer review of course designs."],
              ["Research together", "Joint questions, shared methods and co-supervised student projects."],
              ["Govern together", "Practical policy templates that each university can adapt."],
            ].map(([term, detail]) => (
              <div key={term} className="rounded-2xl border border-white/15 bg-white/5 p-7">
                <dt className="font-display text-xl font-semibold text-cyan">{term}</dt>
                <dd className="mt-3 text-slate-300">{detail}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10"><Button href="/universities" variant="light">Explore university directory</Button></div>
        </div>
      </section>

      <section className={`${wrap} grid gap-14 py-24 lg:grid-cols-2`}>
        <div>
          <SectionHeading title="Featured research" text="Recommended reading published by other organizations." />
          <ul className="mt-8 space-y-4">
            {resources.map((r) => (
              <li key={r.href}>
                <a href={r.href} target="_blank" rel="noopener noreferrer" className={`${card} flex items-center gap-5 p-5`}>
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-mist text-royal"><Icon name="book" /></span>
                  <span>
                    <span className="block font-display font-semibold text-navy">{r.title}</span>
                    <span className="mt-1 block text-sm text-slate-500">{r.publisher}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionHeading title="Upcoming events" text="Major AI conferences run by their own organizers." />
          <ul className="mt-8 space-y-4">
            {events.map((e) => (
              <li key={e.title} className={`${card} flex items-center gap-5 p-5`}>
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-cyan"><Icon name="calendar" /></span>
                <div>
                  <h3 className="font-semibold text-navy">{e.title}</h3>
                  <p className="mt-1 text-sm text-slate-500">{e.format}</p>
                  <p className="text-sm font-semibold text-teal">{e.date}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${wrap} pb-24`}>
        <div className="flex flex-col gap-8 rounded-3xl bg-gradient-to-r from-navy via-royal to-teal p-8 text-white sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-3xl font-semibold">Subscribe to our newsletter</h2>
            <p className="mt-3 text-slate-200">News from {site.name}.</p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
