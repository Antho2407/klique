import Link from "next/link";
import type { Category } from "@/lib/mock-data";
import { crewsByCategory, categoryMeta } from "@/lib/mock-data";
import { CrewCard } from "./CrewCard";
import { ArrowRight } from "lucide-react";

type Props = {
  category: Category;
};

export function CategoryRow({ category }: Props) {
  const items = crewsByCategory(category, { visibility: "public" });
  const meta = categoryMeta[category];
  if (items.length === 0) return null;

  return (
    <section>
      <div className="flex items-center justify-between mb-3 px-4 md:px-0">
        <div>
          <h2 className="font-semibold text-h4 flex items-center gap-2">
            <span>{meta.emoji}</span>
            {meta.label}
          </h2>
          <p className="text-small text-slate">{meta.tagline}</p>
        </div>
        <Link
          href={`/browse?category=${category}`}
          className="flex items-center gap-1 text-small text-crew-purple font-medium hover:gap-2 transition-all"
        >
          See all
          <ArrowRight size={14} />
        </Link>
      </div>
      <div className="flex gap-3 overflow-x-auto scroll-rail px-4 md:px-0 pb-2">
        {items.map((crew) => (
          <CrewCard key={crew.id} crew={crew} />
        ))}
      </div>
    </section>
  );
}
