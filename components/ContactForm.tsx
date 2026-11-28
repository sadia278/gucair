"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { checkContact, topics, type ContactErrors, type ContactInput } from "@/lib/contact";

const empty: ContactInput = { name: "", email: "", organization: "", topic: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState({ text: "", ok: false });
  const [sending, setSending] = useState(false);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const website = new FormData(event.currentTarget).get("website");
    const check = checkContact(form);
    setErrors(check.errors);
    setStatus({ text: "", ok: false });
    if (!check.valid) return;

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...check.data, website }),
      });
      const result = await res.json();
      setErrors(result.errors ?? {});
      setStatus({ text: result.message, ok: res.ok });
      if (res.ok) setForm(empty);
    } catch {
      setStatus({ text: "Could not connect. Check your internet and try again.", ok: false });
    } finally {
      setSending(false);
    }
  }

  const props = (name: keyof ContactInput) => ({
    id: name,
    name,
    value: form[name],
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    onChange: (e: { target: { value: string } }) => setForm((old) => ({ ...old, [name]: e.target.value })),
    className: "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 aria-invalid:border-red-600",
  });

  const field = (name: keyof ContactInput, label: string, control: ReactNode, wide = false) => (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={name} className="font-semibold text-navy">{label}</label>
      {control}
      {errors[name] && <p id={`${name}-error`} className="mt-1 text-sm text-red-700">{errors[name]}</p>}
    </div>
  );

  return (
    <form onSubmit={send} noValidate className="grid gap-5 rounded-3xl border border-slate-200 p-6 sm:grid-cols-2 sm:p-10">
      {field("name", "Full name", <input {...props("name")} autoComplete="name" />)}
      {field("email", "Email address", <input {...props("email")} type="email" autoComplete="email" />)}
      {field("organization", "University or organization (optional)", <input {...props("organization")} autoComplete="organization" />)}
      {field("topic", "Topic",
        <select {...props("topic")}>
          <option value="">Choose a topic</option>
          {topics.map((t) => <option key={t}>{t}</option>)}
        </select>)}
      {field("message", "Message", <textarea {...props("message")} rows={6} maxLength={2000} />, true)}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="sm:col-span-2">
        <button type="submit" disabled={sending} className="rounded-full bg-gradient-to-r from-royal to-teal px-8 py-3.5 font-semibold text-white hover:brightness-110 disabled:opacity-60">
          {sending ? "Sending…" : "Send message"}
        </button>
        <p role="status" className={`mt-4 min-h-6 font-semibold ${status.ok ? "text-teal" : "text-red-700"}`}>{status.text}</p>
      </div>
    </form>
  );
}
