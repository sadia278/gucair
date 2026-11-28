import Button from "@/components/Button";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-32 text-center">
      <p className="font-display text-7xl font-bold text-royal">404</p>
      <h1 className="mt-4 text-3xl font-semibold text-navy">Page not found</h1>
      <p className="mb-8 mt-4 text-lg text-slate-600">The address may be wrong, or the page may have moved.</p>
      <Button href="/" variant="dark">Back to home</Button>
    </section>
  );
}
