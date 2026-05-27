import Link from "next/link";
import { AiSearchBar } from "@/components/crew/AiSearchBar";
import { CrewCard } from "@/components/crew/CrewCard";
import { publicCrews, categoryMeta, type Category } from "@/lib/mock-data";
import { TrendingDown, Users, Zap, ShieldCheck, Sparkles } from "lucide-react";

const featuredCategories: Category[] = ["watch-parties", "subscriptions", "events", "travel"];

const valueProps = [
  {
    icon: <TrendingDown size={22} className="text-crew-purple" />,
    bg: "bg-lavender/40",
    title: "Save real money",
    body: "Group rates, bulk discounts, shared subs — the savings are immediate and automatic.",
  },
  {
    icon: <Sparkles size={22} className="text-crew-coral" />,
    bg: "bg-blush/50",
    title: "Find your people",
    body: "Browse public kliques or start your own. Gym. Concert. Holiday. Pub crawl. Whatever.",
  },
  {
    icon: <Zap size={22} className="text-crew-gold" />,
    bg: "bg-crew-gold/20",
    title: "Zero Venmo chasing",
    body: "Everyone pays their slice through Cleo. We collect before we release. No awkward IOUs.",
  },
  {
    icon: <ShieldCheck size={22} className="text-success" />,
    bg: "bg-green/30",
    title: "Safe by design",
    body: "Money is held until the klique is full. If it falls apart, everyone gets refunded. Simple.",
  },
];

const funStats = [
  { value: "4M+", label: "Cleo users ready to klique up" },
  { value: "£47", label: "Avg monthly saving per member" },
  { value: "2 min", label: "To find your first klique" },
  { value: "0%", label: "Awkward money conversations" },
];

export default function HomePage() {
  const featured = publicCrews().slice(0, 6);

  return (
    <div className="flex flex-col">
      {/* ─── HERO ─── */}
      <section className="relative bg-crew-mesh overflow-hidden">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-crew-purple/20 blur-3xl" />
          <div className="absolute top-10 right-10 h-48 w-48 rounded-full bg-crew-pink/25 blur-2xl" />
          <div className="absolute bottom-0 left-1/3 h-40 w-40 rounded-full bg-crew-gold/20 blur-2xl" />
        </div>

        <div className="relative mx-auto max-w-5xl px-4 pt-16 pb-20 flex flex-col items-center text-center gap-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-crew-purple/30 bg-lavender/40 px-3 py-1 text-tiny font-medium text-cocoa">
            <Sparkles size={11} className="text-crew-purple" />
            A Cleo concept · by the people who hate expensive things
          </span>

          <h1 className="text-display font-bold leading-none tracking-tight max-w-2xl">
            Money&apos;s better{" "}
            <span className="font-display italic text-gradient">
              in a klique.
            </span>
          </h1>

          <p className="text-h4 text-slate max-w-xl leading-relaxed font-normal">
            Find your people. Halve the bill. Group subs, shared events, and
            group holidays — all without the awkward money chat.
          </p>

          <AiSearchBar
            placeholder='Ask Klique anything… "F1 with mates in London"'
            className="w-full max-w-lg shadow-[0_8px_32px_-12px_rgba(181,139,255,0.45)]"
          />

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/browse"
              className="rounded-full bg-crew-gradient text-white font-semibold px-7 py-3 text-base shadow-[0_8px_24px_-8px_rgba(181,139,255,0.6)] hover:opacity-90 hover:-translate-y-0.5 transition-all"
            >
              Browse Kliques
            </Link>
            <Link
              href="/my-crews"
              className="rounded-full border-2 border-cocoa bg-transparent text-cocoa font-semibold px-7 py-3 text-base hover:bg-cocoa/5 transition-all"
            >
              My Kliques
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 mt-2">
            {["Find your Klique", "Just Klique", "It just Kliques"].map((t) => (
              <span key={t} className="text-small text-slate/70 italic">
                &ldquo;{t}&rdquo;
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STATS STRIP ─── */}
      <section className="border-y border-cocoa/5 bg-white/60 py-6">
        <div className="mx-auto max-w-5xl px-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {funStats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-h2 font-bold text-gradient">{s.value}</p>
              <p className="text-tiny text-slate mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── VALUE PROPS ─── */}
      <section className="mx-auto max-w-5xl px-4 py-14 flex flex-col gap-6">
        <div className="text-center">
          <h2 className="text-h2 font-bold">
            Why solo when you can{" "}
            <span className="text-gradient font-display italic">klique?</span>
          </h2>
          <p className="text-base text-slate mt-2 max-w-md mx-auto">
            Savings, simplicity, and zero spreadsheets.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {valueProps.map((vp) => (
            <div
              key={vp.title}
              className="rounded-2xl border border-cocoa/5 bg-white p-5 flex gap-4 hover:-translate-y-0.5 hover:shadow-md transition-all"
            >
              <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${vp.bg}`}>
                {vp.icon}
              </span>
              <div>
                <p className="font-semibold text-small">{vp.title}</p>
                <p className="text-small text-slate mt-0.5 leading-relaxed">{vp.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── FEATURED CREWS ─── */}
      <section className="bg-crew-mesh-soft py-14">
        <div className="mx-auto max-w-5xl px-4 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-h2 font-bold">Hot kliques 🔥</h2>
              <p className="text-small text-slate mt-1">Filling up fast — grab your spot</p>
            </div>
            <Link
              href="/browse"
              className="text-small text-crew-purple font-medium hover:underline"
            >
              See all →
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto scroll-rail pb-2">
            {featured.map((crew) => (
              <CrewCard key={crew.id} crew={crew} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── CATEGORY SHOWCASE ─── */}
      <section className="mx-auto max-w-5xl px-4 py-14 flex flex-col gap-6">
        <h2 className="text-h2 font-bold text-center">
          Whatever you&apos;re into,{" "}
          <span className="text-gradient font-display italic">there&apos;s a klique</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {featuredCategories.map((cat) => {
            const meta = categoryMeta[cat];
            return (
              <Link
                key={cat}
                href={`/browse#${cat}`}
                className="flex flex-col items-center gap-2 rounded-2xl border border-cocoa/5 bg-white p-5 text-center hover:-translate-y-1 hover:shadow-md transition-all"
              >
                <span className="text-3xl">{meta.emoji}</span>
                <p className="font-semibold text-small">{meta.label}</p>
                <p className="text-tiny text-slate">{meta.tagline}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="border-t border-cocoa/5 bg-white/60 py-14">
        <div className="mx-auto max-w-3xl px-4 text-center flex flex-col gap-8">
          <h2 className="text-h2 font-bold">How Klique works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: "1", emoji: "🔍", title: "Find a klique", body: "Browse by vibe, or ask our AI to find something that fits." },
              { step: "2", emoji: "🫂", title: "Join up", body: "Hit 'I'm in'. Cleo holds your share — no one gets charged until the klique's full." },
              { step: "3", emoji: "💸", title: "Save automatically", body: "Auto-splits on the due date. No spreadsheets, no awkward reminders." },
            ].map(({ step, emoji, title, body }) => (
              <div key={step} className="flex flex-col items-center gap-3">
                <div className="relative">
                  <span className="text-4xl">{emoji}</span>
                  <span className="absolute -top-1 -right-2 w-5 h-5 rounded-full bg-cocoa text-bone text-tiny font-bold flex items-center justify-center">
                    {step}
                  </span>
                </div>
                <p className="font-semibold text-small">{title}</p>
                <p className="text-small text-slate leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section className="relative py-16 flex flex-col items-center gap-5 bg-crew-mesh overflow-hidden">
        <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-64 w-96 rounded-full bg-crew-purple/15 blur-3xl" />
        <h2 className="relative text-h1 font-bold text-center max-w-sm leading-tight">
          Ready to{" "}
          <span className="font-display italic text-gradient">
            just Klique?
          </span>
        </h2>
        <p className="relative text-base text-slate text-center max-w-xs">
          Join 4M+ Cleo users already splitting smarter.
        </p>
        <div className="relative flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/browse"
            className="rounded-full bg-crew-gradient text-white font-semibold px-8 py-3.5 text-base shadow-[0_10px_30px_-10px_rgba(181,139,255,0.7)] hover:opacity-90 hover:-translate-y-0.5 transition-all"
          >
            Find my klique
          </Link>
        </div>
        <p className="relative text-tiny text-slate/60 flex items-center gap-1.5">
          <Users size={11} />
          We take a tiny fee. You take the savings. It just Kliques.
        </p>
      </section>
    </div>
  );
}
