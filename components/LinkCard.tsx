import Icon from "./Icon";

type Props = { href: string; label: string; title: string; text: string; action: string };

export default function LinkCard({ href, label, title, text, action }: Props) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-teal/50 hover:shadow-xl">
      <span className="text-sm font-semibold text-teal">{label}</span>
      <h2 className="mt-3 text-xl font-semibold text-navy">{title}</h2>
      <span className="mb-6 mt-3 text-slate-600">{text}</span>
      <span className="mt-auto flex items-center gap-2 font-semibold text-royal">{action} <Icon name="arrow" className="size-5" /></span>
    </a>
  );
}
