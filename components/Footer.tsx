import Link from "next/link";
import Logo from "./Logo";
import { contact, navLinks, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-abyss text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[2fr_1fr_1fr]">
        <div className="text-white">
          <Logo />
          <p className="mt-4 font-display text-3xl font-bold">{site.short}</p>
          <p className="mt-1 max-w-sm font-display text-lg">{site.name}</p>
          <p className="mt-3 max-w-md text-slate-300">{site.description}</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-lg text-white">Explore</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-cyan">{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <address className="not-italic">
          <h2 className="text-lg text-white">Contact</h2>
          <p className="mt-4">{contact.address}</p>
          <p className="mt-2 break-words">{contact.email}</p>
          <p className="mt-2">{contact.phone}</p>
        </address>
      </div>
      <p className="border-t border-white/10 px-4 py-5 text-center text-sm">
        © {new Date().getFullYear()} {site.name}
        <Link href="/privacy" className="ml-4 underline underline-offset-4 hover:text-cyan">Privacy</Link>
      </p>
    </footer>
  );
}
