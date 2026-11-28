"use client";

import { useState, type FormEvent } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  async function subscribe(event: FormEvent) {
    event.preventDefault();
    setSending(true);
    setMessage("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      setMessage(data.message);
      if (res.ok) setEmail("");
    } catch {
      setMessage("Could not connect. Check your internet and try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={subscribe} className="w-full max-w-lg">
      <label htmlFor="newsletter-email" className="font-semibold">Email address</label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input
          id="newsletter-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@university.edu"
          className="min-w-0 flex-1 rounded-full border border-slate-300 bg-white px-5 py-3 text-ink"
        />
        <button type="submit" disabled={sending} className="rounded-full bg-abyss px-7 py-3 font-semibold text-white hover:bg-navy disabled:opacity-60">
          {sending ? "Subscribing…" : "Subscribe"}
        </button>
      </div>
      <p role="status" className="mt-3 min-h-6">{message}</p>
    </form>
  );
}
