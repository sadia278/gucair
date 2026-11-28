export default function DataNotice({ failed }: { failed: boolean }) {
  return (
    <p role="status" className="rounded-2xl bg-mist p-8 text-center text-lg text-slate-700">
      {failed ? "This list could not be loaded. Please refresh the page in a moment." : "Nothing has been published here yet."}
    </p>
  );
}
