"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";
import { navLinks, site } from "@/lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-abyss text-white">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3 pr-3" onClick={() => setOpen(false)}>
          <Logo />
          <span className="leading-tight">
            <span className="block font-display text-xl font-bold sm:text-2xl">{site.short}</span>
            <span className="block max-w-64 text-[11px] text-slate-300 sm:max-w-none sm:text-xs">{site.name}</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={`rounded-full px-2.5 py-2 text-[15px] transition-colors ${
                link.href === "/contact"
                  ? "ml-2 bg-white px-5 font-semibold text-navy hover:bg-cyan"
                  : "text-slate-300 hover:bg-white/10 hover:text-white aria-[current=page]:text-cyan"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="rounded border border-white/30 px-4 py-2 xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-white/10 px-4 py-3 xl:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={pathname === link.href ? "page" : undefined}
              className="block py-3 text-slate-200 aria-[current=page]:text-cyan"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
