"use client";

import { useState } from "react";
import Icon from "./Icon";
import type { University } from "@/lib/types";

export default function UniversityDirectory({ universities }: { universities: University[] }) {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("");
  const countries = [...new Set(universities.map((u) => u.country))].sort();
  const text = query.trim().toLowerCase();
  const shown = universities.filter(
    (u) => (!country || u.country === country) && `${u.name} ${u.city} ${u.unit}`.toLowerCase().includes(text)
  );
  const field = "rounded-full border border-slate-300 bg-white px-5 py-3";

  return (
    <>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input type="search" aria-label="Search universities" placeholder="Search by university, city or AI unit" value={query} onChange={(e) => setQuery(e.target.value)} className={`${field} flex-1`} />
        <select aria-label="Filter by country" value={country} onChange={(e) => setCountry(e.target.value)} className={field}>
          <option value="">All countries</option>
          {countries.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      <p role="status" className="mt-4 text-slate-600">Showing {shown.length} of {universities.length} universities</p>
      <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((u) => (
          <li key={u.name} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-teal/50 hover:shadow-xl">
            <p className="text-sm font-semibold text-teal">{u.city}{u.city !== u.country && `, ${u.country}`}</p>
            <h2 className="mt-2 text-xl font-semibold text-navy">{u.name}</h2>
            <p className="mt-4 font-semibold text-royal">{u.unit}</p>
            <p className="mb-6 mt-2 text-slate-600">{u.about}</p>
            <a href={u.url} target="_blank" rel="noopener noreferrer" className="mt-auto flex items-center gap-2 font-semibold text-navy hover:text-royal">
              Official website <Icon name="arrow" className="size-5" />
              <span className="sr-only">of {u.name}</span>
            </a>
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p className="mt-6 rounded-2xl bg-mist p-8 text-center">No university matches. Try another name or country.</p>}
    </>
  );
}
