"use client";

import { useState } from "react";
import clsx from "clsx";
import type { Crew } from "@/lib/mock-data";
import { calcSavings } from "@/lib/mock-data";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { X, CheckCircle, Zap, Lock, ArrowRight } from "lucide-react";

type Step = "confirm" | "paying" | "done";

type Props = {
  crew: Crew;
  onClose: () => void;
};

export function JoinCrewModal({ crew, onClose }: Props) {
  const [step, setStep] = useState<Step>("confirm");
  const savings = calcSavings(crew);

  function handleJoin() {
    setStep("paying");
    setTimeout(() => setStep("done"), 1800);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-cocoa/30 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Sheet */}
      <div
        className={clsx(
          "relative w-full max-w-md rounded-3xl bg-cream shadow-2xl animate-pop-in",
          "overflow-hidden",
        )}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-mute hover:text-cocoa transition-colors"
        >
          <X size={20} />
        </button>

        {step === "confirm" && (
          <div className="p-6 flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span className="text-4xl">{crew.emoji}</span>
              <div>
                <h2 className="font-semibold text-h4">{crew.name}</h2>
                <p className="text-small text-slate">{crew.tagline}</p>
              </div>
            </div>

            {/* Savings breakdown */}
            <div className="rounded-2xl bg-white border border-cocoa/5 p-4 flex flex-col gap-3">
              <div className="flex justify-between text-small">
                <span className="text-slate">Solo price</span>
                <span className="line-through text-mute">
                  {formatPrice(crew.marketPricePerPerson, crew.cadence)}
                </span>
              </div>
              <div className="flex justify-between text-small">
                <span className="text-slate">Crew price</span>
                <span className="font-semibold text-cocoa">
                  {formatPrice(crew.pricePerPerson, crew.cadence)}
                </span>
              </div>
              {savings && (
                <div className="border-t border-mist pt-3 flex justify-between">
                  <span className="font-semibold text-small">Your saving</span>
                  <span className="font-semibold text-success">
                    {formatPrice(savings.amount, crew.cadence)} ({savings.pct}% off 🎉)
                  </span>
                </div>
              )}
            </div>

            {/* Cadence info */}
            <div className="flex items-start gap-2 rounded-xl bg-lavender/30 p-3">
              <Zap size={14} className="text-crew-purple mt-0.5 shrink-0" />
              <p className="text-tiny text-cocoa">
                {crew.cadence === "monthly"
                  ? `Auto-splits £${crew.pricePerPerson.toFixed(2)} from your Cleo wallet on the 1st every month.`
                  : crew.cadence === "yearly"
                  ? `One payment of £${crew.pricePerPerson.toFixed(2)} — split from your Cleo wallet.`
                  : `One-off payment of ${formatPrice(crew.pricePerPerson)}. Collect by ${crew.startsAt ?? "the event date"}.`}
              </p>
            </div>

            <div className="flex items-center gap-2 text-tiny text-mute">
              <Lock size=  {11} />
              We collect from everyone before releasing to the host. Zero chase.
            </div>

            <Button variant="gradient" size="lg" className="w-full" onClick={handleJoin}>
              I&apos;m in{" "}
              <ArrowRight size={18} />
            </Button>
          </div>
        )}

        {step === "paying" && (
          <div className="p-10 flex flex-col items-center gap-4">
            <div className="relative flex h-16 w-16 items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-crew-gradient animate-pulse" />
              <span className="relative text-3xl">{crew.emoji}</span>
            </div>
            <p className="font-semibold text-h4 text-center">
              Locking in your spot…
            </p>
            <p className="text-small text-slate text-center">
              Connecting to your Cleo wallet
            </p>
            <div className="flex gap-1 mt-2">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-2 h-2 rounded-full bg-crew-purple animate-pulse-dot"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
          </div>
        )}

        {step === "done" && (
          <div className="p-10 flex flex-col items-center gap-4">
            <CheckCircle size={56} className="text-success" />
            <div className="text-center">
              <p className="font-semibold text-h4">You&apos;re in the crew! 🎉</p>
              <p className="text-small text-slate mt-1">
                {crew.cadence === "one-off"
                  ? `${formatPrice(crew.pricePerPerson)} reserved. Collect kicks in once the crew's full.`
                  : `${formatPrice(crew.pricePerPerson, crew.cadence)} will auto-split from your wallet.`}
              </p>
            </div>
            {savings && (
              <div className="rounded-xl bg-green/40 px-5 py-3 text-center">
                <p className="text-small font-semibold text-cocoa">
                  You&apos;re saving {formatPrice(savings.amount, crew.cadence)} vs going solo 💸
                </p>
              </div>
            )}
            <Button variant="primary" className="w-full mt-2" onClick={onClose}>
              Sweet, let&apos;s go
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
