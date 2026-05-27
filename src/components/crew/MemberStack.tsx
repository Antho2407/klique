import clsx from "clsx";
import type { Member } from "@/lib/mock-data";
import { Avatar } from "@/components/ui/Avatar";
import { Crown } from "lucide-react";

type Props = {
  members: Member[];
  capacity: number;
  showCount?: boolean;
  size?: "xs" | "sm" | "md";
};

export function MemberStack({ members, capacity, showCount = true, size = "xs" }: Props) {
  const shown = members.slice(0, 5);
  const overflow = members.length > 5 ? members.length - 5 : 0;
  const spotsLeft = capacity - members.length;

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center">
        {shown.map((m, i) => (
          <span key={i} className={clsx("relative", i > 0 && "-ml-2")}>
            {i === 0 && (
              <span className="absolute -top-1 -right-0.5 z-10">
                <Crown size={9} className="text-crew-gold fill-crew-gold" />
              </span>
            )}
            <Avatar name={m.name} color={m.color} size={size} ring />
          </span>
        ))}
        {overflow > 0 && (
          <span className={clsx("-ml-2 flex items-center justify-center rounded-full bg-mist text-tiny font-medium text-slate ring-2 ring-white", size === "xs" && "w-6 h-6 text-[10px]", size === "sm" && "w-8 h-8 text-xs")}>
            +{overflow}
          </span>
        )}
      </div>
      {showCount && (
        <span className="text-tiny text-mute">
          {members.length}/{capacity}
          {spotsLeft > 0 && ` · ${spotsLeft} left`}
        </span>
      )}
    </div>
  );
}
