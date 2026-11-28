type Props = { title: string; text: string };

export default function PageHero({ title, text }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-abyss text-white">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_85%_20%,rgb(22_85_192/0.7),transparent_50%),radial-gradient(circle_at_0%_100%,rgb(15_118_110/0.55),transparent_45%)]" />
      <div className="grid-lines absolute inset-0 -z-10" />
      <div className="rise mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24">
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-200 sm:text-xl">{text}</p>
      </div>
    </section>
  );
}
