"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function LoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function signIn(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) router.refresh();
      else setMessage((await res.json()).message);
    } catch {
      setMessage("Could not connect. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={signIn} className="mx-auto my-24 max-w-md rounded-3xl border border-slate-200 p-8 shadow-xl shadow-navy/10">
      <h1 className="text-3xl font-semibold text-navy">Admin sign in</h1>
      <label htmlFor="password" className="mt-6 block font-semibold">Password</label>
      <input id="password" type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3" />
      <button type="submit" disabled={busy} className="mt-5 w-full rounded-full bg-navy py-3 font-semibold text-white hover:bg-royal disabled:opacity-60">
        {busy ? "Signing in…" : "Sign in"}
      </button>
      <p role="alert" className="mt-4 min-h-6 text-red-700">{message}</p>
    </form>
  );
}
