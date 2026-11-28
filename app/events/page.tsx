import type { Metadata } from "next";
import DataNotice from "@/components/DataNotice";
import LinkCard from "@/components/LinkCard";
import PageHero from "@/components/PageHero";
import { getEvents } from "@/lib/data";

export const metadata: Metadata = { title: "Events and conferences", description: "Upcoming international AI conferences." };
export const dynamic = "force-dynamic";

export default async function Events() {
  const data = await getEvents();
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = data?.filter((e) => e.endDate >= today) ?? [];
  return (
    <>
      <PageHero title="Events and conferences" text="Upcoming international AI conferences. Each is run by its own organizers." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        {upcoming.length ? (
          <ul className="grid gap-6 md:grid-cols-2">
            {upcoming.map((e) => (
              <li key={e.title}>
                <LinkCard href={e.url} label={e.when} title={e.title} text={e.place} action="Official website" />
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
