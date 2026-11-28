import Link from "next/link";
import type { ReactNode } from "react";
import Icon from "./Icon";

const styles = {
  primary: "bg-gradient-to-r from-royal to-teal text-white shadow-lg shadow-royal/30 hover:brightness-110",
  outline: "border border-white/30 bg-white/10 text-white backdrop-blur hover:bg-white hover:text-navy",
  dark: "bg-navy text-white hover:bg-royal",
  light: "bg-white text-navy hover:bg-cyan",
};

type Props = { href: string; variant?: keyof typeof styles; children: ReactNode };

export default function Button({ href, variant = "primary", children }: Props) {
  return (
    <Link href={href} className={`group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-semibold transition ${styles[variant]}`}>
      {children}
      <Icon name="arrow" className="size-5 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
