"use client";

import { useState } from "react";
import { levels, pillarQuestions, pillars } from "@/lib/content";

const options = ["Not yet", "Started", "Partly", "Mostly", "Fully"];

export default function ReadinessCheck() {
  const [answers, setAnswers] = useState<(number | null)[]>(() => pillarQuestions.map(() => null));

  const answered = answers.filter((a) => a !== null).length;
  const complete = answered === pillarQuestions.length;
  const score = Math.round((answers.reduce<number>((sum, a) => sum + (a ?? 0), 0) / (pillarQuestions.length * 4)) * 100);
  const level = levels[score <= 25 ? 0 : score <= 50 ? 1 : score <= 75 ? 2 : 3];
  const weakest = pillars[answers.indexOf(Math.min(...answers.map((a) => a ?? 4)))];

  const choose = (index: number, value: number) =>
    setAnswers((old) => old.map((a, i) => (i === index ? value : a)));

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.6fr_1fr]">
      <div className="space-y-5">
        {pillarQuestions.map((question, i) => (
          <fieldset key={question} className="rounded-2xl border border-slate-200 bg-white p-6">
            <legend className="sr-only">{pillars[i].title}</legend>
            <p className="text-sm font-semibold text-teal" aria-hidden="true">{pillars[i].title}</p>
            <p className="mt-1 text-lg text-navy">{question}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {options.map((label, value) => (
                <label key={label} className="cursor-pointer rounded-full border border-slate-300 px-4 py-2 text-sm has-checked:border-royal has-checked:bg-royal has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-teal">
                  <input type="radio" name={`q${i}`} className="sr-only" checked={answers[i] === value} onChange={() => choose(i, value)} />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>

      <aside className="rounded-3xl bg-gradient-to-br from-navy to-royal p-8 text-white lg:sticky lg:top-24" aria-live="polite">
        <h3 className="text-2xl font-semibold">Your result</h3>
        {complete ? (
          <>
            <p className="mt-6 font-display text-6xl font-bold text-cyan">{score}%</p>
            <p className="mt-2 text-2xl font-semibold">{level.name}</p>
            <p className="mt-3 text-slate-200">{level.text}</p>
            <p className="mt-5 border-t border-white/20 pt-5 text-slate-200">
              {score === 100 ? "All six pillars are fully in place." : <>Start with <strong className="text-white">{weakest.title}</strong>.</>}
            </p>
            <button type="button" onClick={() => setAnswers(pillarQuestions.map(() => null))} className="mt-6 rounded-full bg-white px-6 py-3 font-semibold text-navy hover:bg-cyan">
              Start again
            </button>
          </>
        ) : (
          <>
            <p className="mt-4 text-slate-200">Answer all six questions to see your readiness level.</p>
            <progress className="mt-6 h-2 w-full accent-cyan" max={pillarQuestions.length} value={answered} aria-label="Questions answered" />
            <p className="mt-2 text-sm">{answered} of {pillarQuestions.length} answered</p>
          </>
        )}
      </aside>
    </div>
  );
}
