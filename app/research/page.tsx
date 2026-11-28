import type { Metadata } from "next";
import DataNotice from "@/components/DataNotice";
import LinkCard from "@/components/LinkCard";
import PageHero from "@/components/PageHero";
import { getResources } from "@/lib/data";

export const metadata: Metadata = { title: "Research and resources", description: "Frameworks and reports on AI readiness in higher education." };
export const dynamic = "force-dynamic";

export default async function Research() {
  const data = await getResources();
  return (
    <>
      <PageHero title="Research and resources" text="Frameworks and reports on AI readiness, published by universities and international organizations." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        {data?.length ? (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.map((item) => (
              <li key={item.title}>
                <LinkCard href={item.url} label={item.category} title={item.title} text={`Published by ${item.publisher}`} action="Read publication" />
              </li>
            ))}
          </ul>
        ) : (
          <DataNotice failed={data === null} />
        )}
      </section>
    </>
  );
}
