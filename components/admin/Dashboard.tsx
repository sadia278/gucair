"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { sections } from "@/lib/admin-config";

type Row = Record<string, string> & { _id: string };

const button = "rounded-full px-5 py-2 font-semibold";

export default function Dashboard() {
  const router = useRouter();
  const [tab, setTab] = useState("messages");
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState<Record<string, string> | null>(null);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const section = sections[tab];

  // Sends a request and returns the response only when it succeeds.
  const call = useCallback(async (url: string, method = "GET", body?: unknown) => {
    try {
      const res = await fetch(url, {
        method,
        headers: body ? { "Content-Type": "application/json" } : undefined,
        body: body ? JSON.stringify(body) : undefined,
      });
      if (res.status === 401) router.refresh();
      const data = await res.json();
      if (res.ok) return data;
      setNotice(data.message);
    } catch {
      setNotice("Could not connect. Try again.");
    }
    return null;
  }, [router]);

  const load = useCallback(async (name: string) => {
    return (await call(`/api/admin/data/${name}`)) as Row[] | null;
  }, [call]);

  useEffect(() => {
    let current = true;
    setLoading(true);
    load(tab).then((data) => {
      if (!current) return; // the user already moved to another tab
      setRows(data ?? []);
      setLoading(false);
    });
    return () => { current = false; };
  }, [tab, load]);

  const reload = async () => setRows((await load(tab)) ?? []);

  async function save(event: FormEvent) {
    event.preventDefault();
    if (!form) return;
    setBusy(true);
    const url = `/api/admin/data/${tab}${form._id ? `/${form._id}` : ""}`;
    const result = await call(url, form._id ? "PUT" : "POST", form);
    if (result) {
      setNotice(result.message);
      setForm(null);
      await reload();
    }
    setBusy(false);
  }

  async function remove(row: Row) {
    if (!window.confirm(`Delete "${row[section.title]}"? This cannot be undone.`)) return;
    const result = await call(`/api/admin/data/${tab}/${row._id}`, "DELETE");
    if (result) {
      setNotice(result.message);
      setForm(null);
      await reload();
    }
  }

  async function signOut() {
    if (await call("/api/admin/logout", "POST")) router.refresh();
  }

  const show = (value: string, type?: string) => (type === "date" ? value?.slice(0, 10) : value) || "—";

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold text-navy">Admin panel</h1>
        <button type="button" onClick={signOut} className={`${button} border border-slate-300 hover:bg-mist`}>Sign out</button>
      </div>

      <nav aria-label="Admin sections" className="mt-8 flex flex-wrap gap-2">
        {Object.entries(sections).map(([name, s]) => (
          <button key={name} type="button" aria-pressed={tab === name}
            onClick={() => { if (name === tab) return; setTab(name); setRows([]); setForm(null); setNotice(""); }}
            className={`${button} bg-mist text-navy aria-pressed:bg-navy aria-pressed:text-white`}>
            {s.label}
          </button>
        ))}
      </nav>

      <p role="status" className="mt-5 min-h-6 font-semibold text-teal">{notice}</p>

      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold text-navy">{section.label}{!loading && ` (${rows.length})`}</h2>
        {section.editable && (
          <button type="button" onClick={() => { setForm({}); setNotice(""); }} className={`${button} bg-teal text-white hover:bg-navy`}>Add new</button>
        )}
      </div>

      {form && (
        <form onSubmit={save} key={form._id ?? "new"} className="mt-5 grid gap-4 rounded-2xl border-2 border-teal p-6 sm:grid-cols-2">
          <h3 className="text-xl font-semibold text-navy sm:col-span-2">{form._id ? "Edit record" : "New record"}</h3>
          {section.fields.map((field, i) => {
            const props = {
              required: !field.optional,
              autoFocus: i === 0,
              value: form[field.name] ?? "",
              onChange: (e: { target: { value: string } }) => setForm({ ...form, [field.name]: e.target.value }),
              className: "mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5",
            };
            return (
              <label key={field.name} className={`font-semibold ${field.type === "textarea" ? "sm:col-span-2" : ""}`}>
                {field.label}
                {field.type === "textarea" ? <textarea rows={4} {...props} /> : <input type={field.type} {...props} />}
              </label>
            );
          })}
          <div className="flex gap-3 sm:col-span-2">
            <button type="submit" disabled={busy} className={`${button} bg-navy text-white disabled:opacity-60`}>{busy ? "Saving…" : "Save"}</button>
            <button type="button" onClick={() => setForm(null)} className={`${button} border border-slate-300`}>Cancel</button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="mt-6">Loading…</p>
      ) : rows.length === 0 ? (
        <p className="mt-6 rounded-2xl bg-mist p-8 text-center">No records yet.</p>
      ) : (
        <ul className="mt-5 space-y-3">
          {rows.map((row) => (
            <li key={row._id} className="rounded-2xl border border-slate-200 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="min-w-0 break-words text-lg font-semibold text-navy">{row[section.title]}</h3>
                <div className="flex gap-2">
                  {section.editable && (
                    <button type="button" onClick={() => { setForm({ ...row }); setNotice(""); window.scrollTo({ top: 0, behavior: "smooth" }); }} className={`${button} bg-mist text-navy`}>Edit</button>
                  )}
                  <button type="button" onClick={() => remove(row)} className={`${button} text-red-700 hover:bg-red-50`}>Delete</button>
                </div>
              </div>
              <dl className="mt-2 text-sm text-slate-600">
                {section.fields.filter((f) => f.name !== section.title).map((f) => (
                  <div key={f.name} className="flex gap-2">
                    <dt className="shrink-0 font-semibold">{f.label}:</dt>
                    <dd className="min-w-0 whitespace-pre-wrap break-words">{show(row[f.name], f.type)}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
