"use client";

import { useState } from "react";
import clsx from "clsx";
import Link from "next/link";
import { myCrews, publicCrews, categoryMeta, type Category } from "@/lib/mock-data";
import { CrewCard } from "@/components/crew/CrewCard";
import { formatPrice } from "@/lib/format";
import { Users, Globe, Lock, TrendingDown } from "lucide-react";

type Tab = "mine" | "public";

export default function MyCrewsPage() {
  const [tab, setTab] = useState<Tab>("mine");

  const mine = myCrews();
  const discover = publicCrews().filter((c) => !c.joined);

  const totalSaved = mine.reduce((acc, c) => {
    const diff = c.marketPricePerPerson - c.pricePerPerson;
    return acc + (diff > 0 ? diff : 0);
  }, 0);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-crew-mesh-soft border-b border-cocoa/5">
        <div className="mx-auto max-w-5xl px-4 py-8">
          <h1 className="text-h2 font-bold">My Kliques 🫂</h1>
          <p className="text-small text-slate mt-1">
            Groups you&apos;re in, money you&apos;re saving.
          </p>

          {mine.length > 0 && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-green/40 border border-green/30 px-4 py-3">
              <TrendingDown size={16} className="text-success" />
              <span className="text-small font-semibold text-cocoa">
                Saving you{" "}
                <span className="text-success">
                  {formatPrice(totalSaved)}/mo
                </span>{" "}
                across {mine.length} kliques
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-6 flex flex-col gap-6">
        {/* Tabs */}
        <div className="flex gap-1 rounded-2xl bg-mist p-1 w-fit">
          {[
            { key: "mine" as Tab, label: "My Kliques", icon: Lock },
            { key: "public" as Tab, label: "Discover more", icon: Globe },
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={clsx(
                "flex items-center gap-2 rounded-xl px-4 py-2 text-small transition-all",
                tab === key
                  ? "bg-white font-semibold text-cocoa shadow-sm"
                  : "text-slate hover:text-cocoa",
              )}
            >
              <Icon size={14} />
              {label}
              {key === "mine" && mine.length > 0 && (
                <span className="rounded-full bg-cocoa/10 px-1.5 py-0.5 text-tiny font-bold">
                  {mine.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {tab === "mine" && (
          <>
            {mine.length === 0 ? (
              <div className="flex flex-col items-center gap-4 py-20 text-center">
                <span className="text-6xl">😬</span>
                <p className="font-semibold text-h4">Your wallet&apos;s lonely.</p>
                <p className="text-small text-slate">Time to find a klique.</p>
                <Link
                  href="/browse"
                  className="rounded-full bg-crew-gradient text-white font-semibold px-6 py-2.5 shadow hover:opacity-90 transition-opacity"
                >
                  Browse Kliques
                </Link>
              </div>
            ) : (
              <>
                {/* Group by category */}
                {(
                  [...new Set(mine.map((c) => c.category))] as Category[]
                ).map((cat) => {
                  const catCrews = mine.filter((c) => c.category === cat);
                  const meta = categoryMeta[cat];
                  return (
                    <section key={cat}>
                      <h2 className="font-semibold text-small text-slate mb-3 flex items-center gap-1.5">
                        {meta.emoji} {meta.label}
                      </h2>
                      <div className="flex flex-col gap-3">
                        {catCrews.map((crew) => (
                          <Link key={crew.id} href={`/c/${crew.slug}`}>
                            <div className="flex items-center gap-3 rounded-2xl bg-white border border-cocoa/5 p-4 hover:-translate-y-0.5 hover:shadow-md transition-all">
                              <span className="text-3xl">{crew.emoji}</span>
                              <div className="flex-1 min-w-0">
                                <p className="font-semibold text-small truncate">{crew.name}</p>
                                <p className="text-tiny text-mute flex items-center gap-1 mt-0.5">
                                  <Users size={10} />
                                  {crew.members.length} members
                                  {crew.cadence === "monthly" && " · auto-splits monthly"}
                                </p>
                              </div>
                              <div className="text-right shrink-0">
                                <p className="font-semibold text-small">
                                  {formatPrice(crew.pricePerPerson, crew.cadence)}
                                </p>
                                {crew.marketPricePerPerson > crew.pricePerPerson && (
                                  <p className="text-tiny text-success">
                                    save {formatPrice(crew.marketPricePerPerson - crew.pricePerPerson, crew.cadence)}
                                  </p>
                                )}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </section>
                  );
                })}
              </>
            )}
          </>
        )}

        {tab === "public" && (
          <div>
            <p className="text-small text-slate mb-4">
              {discover.length} public kliques you haven&apos;t joined yet
            </p>
            <div className="flex flex-wrap gap-3">
              {discover.slice(0, 12).map((crew) => (
                <CrewCard key={crew.id} crew={crew} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
