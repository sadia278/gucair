import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import { contact } from "@/lib/site";

export const metadata: Metadata = { title: "Contact Us", description: "Contact the consortium or ask about joining." };

const details = [
  ["Address", contact.address],
  ["Email", contact.email],
  ["Phone", contact.phone],
];

export default function Contact() {
  return (
    <>
      <PageHero title="Contact us" text="Ask about joining the consortium, our programs or research collaboration." />
      <section className="mx-auto grid max-w-7xl items-start gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_2fr]">
        <div className="rounded-3xl bg-gradient-to-br from-navy to-royal p-8 text-white">
          <h2 className="text-2xl font-semibold">Our office</h2>
          <dl className="mt-6 space-y-5">
            {details.map(([term, value]) => (
              <div key={term}>
                <dt className="font-semibold text-cyan">{term}</dt>
                <dd className="mt-1 break-words">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
