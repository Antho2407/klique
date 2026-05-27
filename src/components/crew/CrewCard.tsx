"use client";

import clsx from "clsx";
import Link from "next/link";
import type { Crew } from "@/lib/mock-data";
import { formatPrice } from "@/lib/format";
import { MemberStack } from "./MemberStack";
import { SavingsPill } from "./SavingsPill";
import { StatusBadge } from "./StatusBadge";
import { MapPin, Calendar } from "lucide-react";

type Props = {
  crew: Crew;
  className?: string;
};

const categoryColor: Record<string, string> = {
  subscriptions: "from-crew-purple/30 to-crew-pink/30",
  "group-buys": "from-crew-gold/30 to-crew-coral/30",
  events: "from-crew-pink/30 to-blush/60",
  travel: "from-sky/40 to-lavender/30",
  "watch-parties": "from-crew-coral/30 to-crew-gold/30",
  memberships: "from-green/40 to-sky/30",
};

export function CrewCard({ crew, className }: Props) {
  return (
    <Link href={`/c/${crew.slug}`} className="group block">
      <div
        className={clsx(
          "relative overflow-hidden rounded-2xl transition-all duration-200",
          "hover:-translate-y-1 hover:shadow-[0_16px_40px_-12px_rgba(71,32,28,0.22)]",
          "shadow-[0_2px_8px_-4px_rgba(71,32,28,0.10)] bg-white",
          "w-[220px] shrink-0",
          className,
        )}
      >
        {/* Hero gradient / visual */}
        <div
          className={clsx(
            "h-32 w-full bg-gradient-to-br flex items-center justify-center text-4xl relative",
            categoryColor[crew.category] ?? "from-lavender/30 to-pink/30",
          )}
        >
          <span>{crew.emoji}</span>
          {crew.status !== "open" && (
            <div className="absolute top-2 right-2">
              <StatusBadge status={crew.status} />
            </div>
          )}
          <div className="absolute bottom-2 left-2">
            <SavingsPill crew={crew} />
          </div>
        </div>

        {/* Body */}
        <div className="p-3 flex flex-col gap-2">
          <p className="font-semibold text-small text-cocoa leading-tight line-clamp-2">
            {crew.name}
          </p>
          <p className="text-tiny text-slate line-clamp-2 leading-snug">
            {crew.tagline}
          </p>

          {(crew.location || crew.startsAt) && (
            <div className="flex flex-col gap-0.5">
              {crew.location && (
                <span className="flex items-center gap-1 text-tiny text-mute">
                  <MapPin size={10} />
                  {crew.location}
                </span>
              )}
              {crew.startsAt && (
                <span className="flex items-center gap-1 text-tiny text-mute">
                  <Calendar size={10} />
                  {crew.startsAt}
                </span>
              )}
            </div>
          )}

          <div className="flex items-center justify-between mt-1">
            <MemberStack members={crew.members} capacity={crew.capacity} showCount={false} />
            <span className="text-tiny font-semibold text-cocoa">
              {formatPrice(crew.pricePerPerson, crew.cadence)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
