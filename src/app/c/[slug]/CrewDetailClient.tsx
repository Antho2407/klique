"use client";

import { useState } from "react";
import clsx from "clsx";
import Link from "next/link";
import type { Crew } from "@/lib/mock-data";
import { calcSavings, categoryMeta } from "@/lib/mock-data";
import { formatPrice } from "@/lib/format";
import { MemberStack } from "@/components/crew/MemberStack";
import { SavingsPill } from "@/components/crew/SavingsPill";
import { StatusBadge } from "@/components/crew/StatusBadge";
import { JoinCrewModal } from "@/components/crew/JoinCrewModal";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ArrowLeft, MapPin, Calendar, Lock, Globe, TrendingDown, Users } from "lucide-react";

const categoryColor: Record<string, string> = {
  subscriptions: "from-crew-purple/40 via-crew-pink/30 to-crew-coral/20",
  "group-buys": "from-crew-gold/40 via-crew-coral/30 to-pink/20",
  events: "from-crew-pink/40 via-blush/50 to-lavender/30",
  travel: "from-sky/50 via-lavender/40 to-crew-purple/20",
  "watch-parties": "from-crew-coral/40 via-crew-gold/30 to-orange/20",
  memberships: "from-green/40 via-sky/30 to-lavender/20",
};

export function CrewDetailClient({ crew }: { crew: Crew }) {
  const [joining, setJoining] = useState(false);
  const savings = calcSavings(crew);
  const catMeta = categoryMeta[crew.category];
  const canJoin = crew.status !== "full" && !crew.joined;

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div
        className={clsx(
          "relative h-56 md:h-72 w-full bg-gradient-to-br flex items-center justify-center",
          categoryColor[crew.category] ?? "from-lavender/30 to-pink/30",
        )}
      >
        <span className="text-8xl drop-shadow-lg">{crew.emoji}</span>

        {/* Back */}
        <Link
          href="/browse"
          className="absolute top-4 left-4 flex items-center gap-1.5 text-small text-cocoa/70 hover:text-cocoa bg-white/60 backdrop-blur-sm px-3 py-1.5 rounded-full transition-colors"
        >
          <ArrowLeft size={14} />
          Discover
        </Link>

        {/* Badges */}
        <div className="absolute bottom-4 right-4 flex gap-2">
          <SavingsPill crew={crew} />
          <StatusBadge status={crew.status} />
        </div>

        <div className="absolute bottom-4 left-4">
          <Badge tone="neutral" icon={<span>{catMeta.emoji}</span>}>
            {catMeta.label}
          </Badge>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-4 py-6 flex flex-col gap-6">
        {/* Title block */}
        <div>
          <div className="flex items-start justify-between gap-3">
            <h1 className="text-h2 font-bold leading-tight">{crew.name}</h1>
            <span className="flex items-center gap-1 text-tiny text-mute mt-1 shrink-0">
              {crew.visibility === "private" ? (
                <><Lock size={11} /> Private</>
              ) : (
                <><Globe size={11} /> Public</>
              )}
            </span>
          </div>
          <p className="text-base text-slate mt-1">{crew.tagline}</p>
        </div>

        {/* Info chips */}
        <div className="flex flex-wrap gap-2">
          {crew.location && (
            <span className="flex items-center gap-1.5 rounded-full bg-mist px-3 py-1.5 text-tiny text-cocoa">
              <MapPin size={11} />
              {crew.location}
            </span>
          )}
          {crew.startsAt && (
            <span className="flex items-center gap-1.5 rounded-full bg-mist px-3 py-1.5 text-tiny text-cocoa">
              <Calendar size={11} />
              {crew.startsAt}
            </span>
          )}
          {crew.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-mist px-3 py-1.5 text-tiny text-slate">
              #{tag}
            </span>
          ))}
        </div>

        {/* Description */}
        <p className="text-base text-cocoa/80 leading-relaxed">{crew.description}</p>

        {/* Members */}
        <div className="rounded-2xl bg-white border border-cocoa/5 p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-small flex items-center gap-2">
              <Users size={14} />
              The crew ({crew.members.length}/{crew.capacity})
            </span>
            {crew.status !== "open" && <StatusBadge status={crew.status} />}
          </div>
          <MemberStack members={crew.members} capacity={crew.capacity} size="sm" showCount={false} />
          <div className="flex flex-wrap gap-2 mt-1">
            {crew.members.map((m, i) => (
              <span key={i} className="text-tiny text-slate">
                {i === 0 ? `👑 ${m.name}` : m.name}
                {i < crew.members.length - 1 ? "" : ""}
              </span>
            ))}
          </div>
        </div>

        {/* Pricing card */}
        <div className="rounded-2xl bg-white border border-cocoa/5 p-5 flex flex-col gap-4">
          <h2 className="font-semibold text-small flex items-center gap-2">
            <TrendingDown size={14} />
            The maths
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-mist/50 p-3 text-center">
              <p className="text-tiny text-mute mb-1">Solo price</p>
              {crew.marketPricePerPerson > 0 ? (
                <p className="font-semibold text-h4 line-through text-mute">
                  {formatPrice(crew.marketPricePerPerson, crew.cadence)}
                </p>
              ) : (
                <p className="font-semibold text-h4 text-mute">N/A</p>
              )}
            </div>
            <div className="rounded-xl bg-green/30 p-3 text-center">
              <p className="text-tiny text-cocoa/70 mb-1">Klique price</p>
              <p className="font-bold text-h4 text-cocoa">
                {formatPrice(crew.pricePerPerson, crew.cadence)}
              </p>
            </div>
          </div>

          {savings && (
            <div className="rounded-xl bg-green/20 p-3 flex items-center justify-between">
              <span className="text-small font-semibold">You save</span>
              <span className="text-small font-bold text-success">
                {formatPrice(savings.amount, crew.cadence)} · {savings.pct}% off
              </span>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="sticky bottom-4">
          {crew.joined ? (
            <div className="rounded-2xl bg-green/30 border border-green/50 p-4 text-center">
              <p className="font-semibold text-cocoa">You&apos;re already in this crew ✅</p>
              <p className="text-tiny text-slate mt-1">See it in <Link href="/my-crews" className="underline">My Kliques</Link></p>
            </div>
          ) : canJoin ? (
            <Button
              variant="gradient"
              size="lg"
              className="w-full shadow-[0_8px_24px_-8px_rgba(181,139,255,0.5)]"
              onClick={() => setJoining(true)}
            >
              I&apos;m in — join for {formatPrice(crew.pricePerPerson, crew.cadence)}
            </Button>
          ) : (
            <div className="rounded-2xl bg-mist p-4 text-center">
              <p className="font-semibold text-cocoa">This crew is full 😬</p>
              <p className="text-tiny text-slate mt-1">Browse other kliques below</p>
            </div>
          )}
        </div>
      </div>

      {joining && (
        <JoinCrewModal crew={crew} onClose={() => setJoining(false)} />
      )}
    </div>
  );
}
