import clsx from "clsx";
import { type Crew, calcSavings } from "@/lib/mock-data";
import { TrendingDown } from "lucide-react";

export function SavingsPill({ crew, className }: { crew: Crew; className?: string }) {
  const savings = calcSavings(crew);
  if (!savings) return null;

  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 rounded-full bg-green/70 text-cocoa px-2.5 py-1 text-tiny font-semibold",
        className,
      )}
    >
      <TrendingDown size={11} />
      {savings.pct}% off
    </span>
  );
}
