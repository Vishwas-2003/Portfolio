"use client";
import { useState } from "react";
import { roles } from "@/data/experience";

export function Timeline() {
  const [active, setActive] = useState(roles.length - 1);
  const role = roles[active];
  return (
    <div>
      <ol className="grid gap-3 md:grid-cols-4">
        {roles.map((r, i) => (
          <li key={r.id}>
            <button type="button" aria-pressed={i === active} onClick={() => setActive(i)}
              className={`card h-full w-full p-5 text-left transition-colors hover:border-accent ${i === active ? "border-accent" : ""}`}>
              <span aria-hidden className="mb-4 flex gap-1">
                {roles.map((_, step) => <span key={step} className={`h-1 flex-1 rounded ${step <= i ? "bg-accent" : "bg-line"}`} />)}
              </span>
              <span className="font-mono text-xs text-accent">{r.short} · {r.stage}</span>
              <span className="mt-2 block font-medium">{r.title}</span>
              <span className="block text-sm text-muted">{r.org}</span>
            </button>
          </li>
        ))}
      </ol>
      <div aria-live="polite" className="card mt-4 p-6">
        <p className="font-medium">{role.title} · {role.org}</p>
        <p className="text-sm text-muted">{role.period}</p>
        <p className="mt-3 text-muted">{role.points[0]}</p>
      </div>
    </div>
  );
}
