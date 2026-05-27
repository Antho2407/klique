import { Badge } from "@/components/ui/Badge";
import type { Crew } from "@/lib/mock-data";

export function StatusBadge({ status }: { status: Crew["status"] }) {
  if (status === "open") return null;
  if (status === "almost-full")
    return <Badge tone="warning" icon="🔥">Almost full</Badge>;
  return <Badge tone="danger">Full</Badge>;
}
