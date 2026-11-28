import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Privacy", description: "What information this website stores and why." };

const parts = [
  ["Newsletter", "If you subscribe, we store your email address and the time you subscribed."],
  ["Contact form", "We store your name, email address, organization, topic and message so that we can respond."],
  ["Readiness self-check", "Your answers stay in your browser and are not sent to us."],
  ["Cookies and security", "A sign-in cookie is used only for site administrators. We record the network address of failed administrator sign-ins to limit password guessing."],
  ["Service providers", "The website is hosted on Vercel and its database on MongoDB Atlas. These providers process data to run the service."],
];

export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy" text="What information this website stores and why." />
      <div className="mx-auto max-w-3xl space-y-8 px-4 py-16 sm:px-6">
        {parts.map(([title, text]) => (
          <section key={title}>
            <h2 className="text-2xl font-semibold text-navy">{title}</h2>
            <p className="mt-3 text-lg text-slate-700">{text}</p>
          </section>
        ))}
        <p className="rounded-2xl bg-mist p-6 text-lg">
          To ask for your information to be removed, send a message through the <Link href="/contact" className="font-semibold text-royal underline">contact page</Link>.
        </p>
      </div>
    </>
  );
}
