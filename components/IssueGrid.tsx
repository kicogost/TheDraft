"use client";

import { useMemo, useRef, useState } from "react";

export type IssueCard = {
  url: string;
  title: string;
  subtitle?: string;
  date: string;
  number: number;
};

type IssueGridProps = {
  issues: IssueCard[];
  readLabel: string;
  searchLabel: string;
  searchPlaceholder: string;
  surpriseLabel: string;
  noResults: string;
  stamp: string;
};

/**
 * The archive as postcards. Search filters by title and subtitle as you type.
 * "Surprise me" picks a random issue, scrolls to it and gives it a nudge, so
 * the reader still chooses to open it. Every card stays a plain link, so the
 * page works the same with JavaScript off.
 */
export function IssueGrid({
  issues,
  readLabel,
  searchLabel,
  searchPlaceholder,
  surpriseLabel,
  noResults,
  stamp,
}: IssueGridProps) {
  const [query, setQuery] = useState("");
  const [flash, setFlash] = useState<string | null>(null);
  const cards = useRef(new Map<string, HTMLAnchorElement>());

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return issues;
    return issues.filter((issue) =>
      `${issue.title} ${issue.subtitle ?? ""}`.toLowerCase().includes(q),
    );
  }, [issues, query]);

  function surprise() {
    const pool = shown.length ? shown : issues;
    if (!pool.length) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (!shown.includes(pick)) setQuery("");
    setFlash(null);
    requestAnimationFrame(() => {
      const el = cards.current.get(pick.url);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.focus({ preventScroll: true });
      setFlash(pick.url);
    });
  }

  return (
    <div className="mt-14">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <label className="flex-1">
          <span className="label text-ash">{searchLabel}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={searchPlaceholder}
            className="mt-2 w-full border-2 border-ink bg-paper px-4 py-3 text-ink placeholder:text-ash focus:outline-none focus-visible:shadow-[4px_4px_0_0_var(--color-accent)]"
          />
        </label>
        <button
          type="button"
          onClick={surprise}
          className="border-2 border-ink bg-accent px-5 py-3 font-mono text-sm uppercase tracking-[0.15em] text-paper shadow-[4px_4px_0_0_var(--color-ink)] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--color-ink)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
        >
          {surpriseLabel} 🎲
        </button>
      </div>

      {shown.length ? (
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((issue) => (
            <li key={issue.url}>
              <a
                href={issue.url}
                ref={(el) => {
                  if (el) cards.current.set(issue.url, el);
                  else cards.current.delete(issue.url);
                }}
                onAnimationEnd={() => setFlash(null)}
                className={`group relative flex h-full flex-col border-2 border-ink bg-paper transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--color-accent)] ${
                  flash === issue.url ? "shuffle-flash" : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className="postmark absolute top-4 right-4 grid h-14 w-14 place-items-center rounded-full border-2 border-dashed border-accent text-center font-mono text-[9px] uppercase leading-tight tracking-[0.1em] text-accent-deep"
                >
                  {stamp}
                  <br />
                  {String(issue.number).padStart(2, "0")}
                </span>
                <span className="flex flex-1 flex-col gap-2 p-6">
                  <span className="label pr-16 text-ash">{issue.date}</span>
                  <span className="pr-12 font-display text-2xl uppercase leading-tight text-ink">
                    {issue.title}
                  </span>
                  {issue.subtitle ? <span className="text-ink-soft">{issue.subtitle}</span> : null}
                  <span className="label mt-auto pt-2 text-accent-deep">
                    {readLabel}{" "}
                    <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-8 max-w-xl border-2 border-ink bg-paper p-6 text-ink">{noResults}</p>
      )}
    </div>
  );
}
