import type { Metadata } from "next";
import DataNotice from "@/components/DataNotice";
import LinkCard from "@/components/LinkCard";
import PageHero from "@/components/PageHero";
import { getNews } from "@/lib/data";

export const metadata: Metadata = { title: "News and updates", description: "Recent news about AI in higher education." };
export const dynamic = "force-dynamic";

const format = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function News() {
  const data = await getNews();
  return (
    <>
      <PageHero title="News and updates" text="Recent developments in AI and higher education, linked to the original source." />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        {data?.length ? (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.map((item) => (
              <li key={item.title}>
                <LinkCard href={item.url} label={format(item.date)} title={item.title} text={item.summary} action={`Read at ${item.source}`} />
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
