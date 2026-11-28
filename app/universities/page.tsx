import type { Metadata } from "next";
import DataNotice from "@/components/DataNotice";
import PageHero from "@/components/PageHero";
import UniversityDirectory from "@/components/UniversityDirectory";
import { getUniversities } from "@/lib/data";

export const metadata: Metadata = { title: "University Directory", description: "Universities around the world and their work on artificial intelligence." };
export const dynamic = "force-dynamic";

export default async function Universities() {
  const data = await getUniversities();
  return (
    <>
      <PageHero title="University directory" text="Explore how universities around the world are working on artificial intelligence." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <p className="mb-8 rounded-xl border-l-4 border-teal bg-mist p-4 text-slate-700">
          This directory is for information. A listing does not mean that a university is a member or partner of GUCAIR.
        </p>
        {data?.length ? <UniversityDirectory universities={data} /> : <DataNotice failed={data === null} />}
      </section>
    </>
  );
}
