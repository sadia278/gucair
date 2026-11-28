type Props = { title: string; text?: string };

export default function SectionHeading({ title, text }: Props) {
  return (
    <div className="max-w-2xl">
      <h2 className="text-3xl font-semibold text-navy sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-lg text-slate-600">{text}</p>}
    </div>
  );
}
