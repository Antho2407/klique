"use client";

import { useEffect, useState, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { searchCrews, suggestedPrompts } from "@/lib/mock-search";
import type { Crew } from "@/lib/mock-data";
import { CrewCard } from "@/components/crew/CrewCard";
import { Sparkles, ArrowRight } from "lucide-react";
import clsx from "clsx";

export function SearchClient() {
  const params = useSearchParams();
  const router = useRouter();
  const initialQ = params.get("q") ?? "";

  const [query, setQuery] = useState(initialQ);
  const [draft, setDraft] = useState(initialQ);
  const [results, setResults] = useState<Crew[] | null>(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function runSearch(q: string) {
    if (!q.trim()) { setResults(null); return; }
    setLoading(true);
    const found = await searchCrews(q);
    setResults(found);
    setLoading(false);
  }

  useEffect(() => {
    if (initialQ) runSearch(initialQ);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQ]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    setQuery(draft);
    router.replace(`/search?q=${encodeURIComponent(draft.trim())}`);
    runSearch(draft.trim());
  }

  function handlePrompt(p: string) {
    setDraft(p);
    setQuery(p);
    router.replace(`/search?q=${encodeURIComponent(p)}`);
    runSearch(p);
    inputRef.current?.focus();
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 flex flex-col gap-6">
      {/* Title */}
      <div>
        <h1 className="text-h2 font-bold flex items-center gap-2">
          <Sparkles className="text-crew-purple" size={28} />
          Ask Klique ✨
        </h1>
        <p className="text-small text-slate mt-1">
          Tell us what you&apos;re looking for. We&apos;ll find your people.
        </p>
      </div>

      {/* Search bar */}
      <form onSubmit={handleSubmit} className="relative flex items-center rounded-2xl border border-cocoa/10 bg-white shadow-[0_2px_16px_-6px_rgba(71,32,28,0.12)] overflow-hidden">
        <span className="pl-4 text-crew-purple shrink-0">
          <Sparkles size={18} />
        </span>
        <input
          ref={inputRef}
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          autoFocus
          placeholder='Try "F1 with mates in London"'
          className="flex-1 bg-transparent px-3 py-3.5 text-small text-cocoa placeholder:text-mute outline-none"
        />
        {draft && (
          <button
            type="submit"
            className="m-1 flex h-9 w-9 items-center justify-center rounded-xl bg-cocoa text-bone hover:opacity-90 transition-opacity shrink-0"
          >
            <ArrowRight size={16} />
          </button>
        )}
      </form>

      {/* Suggested prompts */}
      {!query && (
        <div className="flex flex-col gap-2">
          <p className="text-tiny text-mute font-medium uppercase tracking-wide">Try these</p>
          <div className="flex flex-wrap gap-2">
            {suggestedPrompts.map((p) => (
              <button
                key={p}
                onClick={() => handlePrompt(p)}
                className="rounded-full border border-cocoa/10 bg-white px-3 py-2 text-small text-cocoa hover:bg-lavender/30 hover:border-crew-purple/30 transition-all"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="flex flex-col items-center gap-4 py-12">
          <div className="flex gap-2">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="w-3 h-3 rounded-full bg-crew-purple animate-pulse-dot"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
          <p className="text-small text-slate italic">Finding kliques for &quot;{query}&quot;…</p>
        </div>
      )}

      {/* Results */}
      {!loading && results !== null && (
        <>
          {results.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-12 text-center">
              <span className="text-5xl">🤔</span>
              <p className="font-semibold text-h4">No kliques found</p>
              <p className="text-small text-slate">
                Try different words — or{" "}
                <button
                  onClick={() => { setQuery(""); setDraft(""); setResults(null); }}
                  className="underline"
                >
                  browse all categories
                </button>
              </p>
            </div>
          ) : (
            <div>
              <p className="text-small text-slate mb-4">
                {results.length} klique{results.length !== 1 ? "s" : ""} for &quot;{query}&quot;
              </p>
              <div className={clsx("flex flex-wrap gap-3")}>
                {results.map((c, i) => (
                  <div key={c.id} className="animate-pop-in" style={{ animationDelay: `${i * 60}ms` }}>
                    <CrewCard crew={c} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
