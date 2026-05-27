export function formatPrice(amount: number, cadence?: string): string {
  const formatted = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);

  if (!cadence) return formatted;
  if (cadence === "monthly") return `${formatted}/mo`;
  if (cadence === "yearly") return `${formatted}/yr`;
  return formatted;
}

export function formatSavings(amount: number, pct: number): string {
  const f = new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
  return `Save ${f} (${pct}% off)`;
}

export function spotsLeft(members: number, capacity: number): string {
  const left = capacity - members;
  if (left <= 0) return "Full";
  if (left === 1) return "1 spot left";
  return `${left} spots left`;
}
