import { AiSearchBar } from "@/components/crew/AiSearchBar";
import { CategoryRow } from "@/components/crew/CategoryRow";
import type { Category } from "@/lib/mock-data";
import { categoryMeta, publicCrews } from "@/lib/mock-data";
import { CrewCard } from "@/components/crew/CrewCard";
import { Zap } from "lucide-react";

const categories: Category[] = [
  "watch-parties",
  "subscriptions",
  "events",
  "travel",
  "memberships",
  "group-buys",
];

export default function BrowsePage() {
  const featured = publicCrews().filter((c) => c.status === "almost-full").slice(0, 6);

  return (
    <div className="min-h-screen">
      {/* Header strip */}
      <div className="bg-crew-mesh-soft border-b border-cocoa/5">
        <div className="mx-auto max-w-5xl px-4 py-8 flex flex-col gap-4">
          <div>
            <h1 className="text-h2 font-bold leading-tight">
              Discover Kliques 🔍
            </h1>
            <p className="text-small text-slate mt-1">
              {publicCrews().length} kliques saving people money right now
            </p>
          </div>
          <AiSearchBar />

          {/* Category chips */}
          <div className="flex flex-wrap gap-2 mt-1">
            {categories.map((cat) => {
              const meta = categoryMeta[cat];
              return (
                <a
                  key={cat}
                  href={`#${cat}`}
                  className="flex items-center gap-1.5 rounded-full border border-cocoa/10 bg-white/70 px-3 py-1.5 text-tiny font-medium text-cocoa hover:bg-white hover:shadow-sm transition-all"
                >
                  {meta.emoji}
                  {meta.label}
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-8 flex flex-col gap-10">
        {/* Almost full — urgent rail */}
        {featured.length > 0 && (
          <section id="featured">
            <div className="flex items-center gap-2 mb-3">
              <Zap size={16} className="text-crew-coral" />
              <h2 className="font-semibold text-h4">Filling up fast</h2>
            </div>
            <div className="flex gap-3 overflow-x-auto scroll-rail pb-2">
              {featured.map((crew) => (
                <CrewCard key={crew.id} crew={crew} />
              ))}
            </div>
          </section>
        )}

        {/* Category rows */}
        {categories.map((cat) => (
          <div key={cat} id={cat}>
            <CategoryRow category={cat} />
          </div>
        ))}
      </div>
    </div>
  );
}
