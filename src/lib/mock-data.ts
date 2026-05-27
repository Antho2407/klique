export type Category =
  | "subscriptions"
  | "group-buys"
  | "events"
  | "travel"
  | "watch-parties"
  | "memberships";

export type Cadence = "one-off" | "monthly" | "yearly";

export type Member = {
  name: string;
  color: string; // tailwind bg-* class
};

export type Crew = {
  id: string;
  slug: string;
  name: string;
  emoji: string;
  category: Category;
  tagline: string;
  description: string;
  host: Member;
  members: Member[];
  capacity: number;
  pricePerPerson: number; // GBP
  marketPricePerPerson: number; // GBP — what you'd pay solo
  cadence: Cadence;
  status: "open" | "almost-full" | "full";
  location?: string;
  startsAt?: string;
  tags: string[];
  visibility: "public" | "private";
  joined?: boolean;
  vibeGradient: string; // tailwind gradient
};

export const categoryMeta: Record<
  Category,
  { label: string; emoji: string; tagline: string }
> = {
  subscriptions: {
    label: "Shared subscriptions",
    emoji: "🎧",
    tagline: "Split it. Stream it. Save it.",
  },
  "group-buys": {
    label: "Group buys",
    emoji: "🛒",
    tagline: "Bulk power. Tiny price.",
  },
  events: {
    label: "Events",
    emoji: "🎟️",
    tagline: "Group rates. Better seats.",
  },
  travel: {
    label: "Travel",
    emoji: "✈️",
    tagline: "Cheaper together. Always.",
  },
  "watch-parties": {
    label: "Watch parties",
    emoji: "📺",
    tagline: "Whole tables. Whole pubs. Whole vibe.",
  },
  memberships: {
    label: "Memberships",
    emoji: "💪",
    tagline: "Skip the fee. Bring the crew.",
  },
};

const avatarColors = [
  "bg-crew-purple",
  "bg-crew-pink",
  "bg-crew-coral",
  "bg-crew-gold",
  "bg-green",
  "bg-sky",
  "bg-lavender",
  "bg-blush",
];

function m(name: string, i = 0): Member {
  return { name, color: avatarColors[i % avatarColors.length] };
}

export const crews: Crew[] = [
  {
    id: "1",
    slug: "spotify-family-hackney",
    name: "Spotify Family — Hackney Edition",
    emoji: "🎧",
    category: "subscriptions",
    tagline: "Six people. One bill. Endless playlists.",
    description:
      "We need two more music-lovers to fill the slots. No country bias. Co-host approves new members within 24h.",
    host: m("Maya O", 0),
    members: [m("Maya O", 0), m("Tom P", 1), m("Lina V", 2), m("Kofi A", 3)],
    capacity: 6,
    pricePerPerson: 2.83,
    marketPricePerPerson: 11.99,
    cadence: "monthly",
    status: "open",
    tags: ["music", "subscription", "monthly"],
    visibility: "public",
    vibeGradient: "from-crew-purple via-crew-pink to-crew-coral",
  },
  {
    id: "2",
    slug: "f1-sundays-lockhart",
    name: "F1 Sundays @ The Lockhart",
    emoji: "🏎️",
    category: "watch-parties",
    tagline: "Reserved table for 8. Big screen, bigger pints.",
    description:
      "The Lockhart in Marylebone holds a private table for us every race Sunday. £15 includes table, screen and the first round.",
    host: m("Jordi K", 1),
    members: [
      m("Jordi K", 1),
      m("Sara M", 2),
      m("Bea L", 3),
      m("Theo C", 4),
      m("Nina R", 5),
      m("Dom F", 6),
    ],
    capacity: 8,
    pricePerPerson: 15,
    marketPricePerPerson: 28,
    cadence: "one-off",
    status: "almost-full",
    location: "Marylebone, London",
    startsAt: "Sun 7 Jun · 13:00",
    tags: ["f1", "pub", "sunday", "watch-party"],
    visibility: "public",
    vibeGradient: "from-crew-coral via-crew-gold to-crew-pink",
  },
  {
    id: "3",
    slug: "puregym-liverpool-st",
    name: "PureGym Crew — Liverpool St",
    emoji: "💪",
    category: "memberships",
    tagline: "Skip the £25 joining fee. Group rate locked in.",
    description:
      "12-person referral pod. Everyone joins on the same day → no joining fees, plus a corporate discount on monthly.",
    host: m("Ade T", 2),
    members: [m("Ade T", 2), m("Mira H", 3), m("Jules K", 4), m("Sami P", 5), m("Ron D", 6)],
    capacity: 12,
    pricePerPerson: 19.99,
    marketPricePerPerson: 28.99,
    cadence: "monthly",
    status: "open",
    location: "Liverpool Street, London",
    tags: ["gym", "fitness", "membership"],
    visibility: "public",
    vibeGradient: "from-green via-sky to-lavender",
  },
  {
    id: "4",
    slug: "beyonce-section-a",
    name: "Beyoncé Section A × 6 — O2 Arena",
    emoji: "💃",
    category: "events",
    tagline: "Six floor seats. Group rate. Resale-proof.",
    description:
      "Block of 6 floor seats released through fan-club group buying. Pay once, name on the ticket, no resale shenanigans.",
    host: m("Tasha B", 3),
    members: [m("Tasha B", 3), m("Liv R", 4), m("Mo F", 5), m("Kai E", 6), m("Sammy W", 7)],
    capacity: 6,
    pricePerPerson: 140,
    marketPricePerPerson: 180,
    cadence: "one-off",
    status: "almost-full",
    location: "The O2, London",
    startsAt: "Sat 12 Sep · 19:30",
    tags: ["concert", "music", "tickets"],
    visibility: "public",
    vibeGradient: "from-crew-purple via-crew-pink to-blush",
  },
  {
    id: "5",
    slug: "pub-buyout-euros-final",
    name: "Pub Buyout — Euros Final",
    emoji: "⚽",
    category: "watch-parties",
    tagline: "We're renting The Lamb. Whole pub. One night.",
    description:
      "30-person pub buyout for the Euros final. £25 a head includes one drink, hot food, and the best telly in N1.",
    host: m("Connor L", 4),
    members: [
      m("Connor L", 4),
      m("Bex P", 5),
      m("Jay W", 6),
      m("Hattie M", 7),
      m("Pri S", 0),
      m("Yusuf K", 1),
      m("Romy B", 2),
    ],
    capacity: 30,
    pricePerPerson: 25,
    marketPricePerPerson: 55,
    cadence: "one-off",
    status: "open",
    location: "Islington, London",
    startsAt: "Sun 12 Jul · 19:00",
    tags: ["football", "euros", "pub", "watch-party"],
    visibility: "public",
    vibeGradient: "from-crew-gold via-crew-coral to-crew-pink",
  },
  {
    id: "6",
    slug: "nye-manor-cotswolds",
    name: "NYE Manor — Cotswolds 2026",
    emoji: "🏰",
    category: "travel",
    tagline: "10-bed manor. Hot tub. Indoor disco. Dec 30 – Jan 2.",
    description:
      "Sleeps 12, we're holding 10 slots for crew. Includes cleaning, welcome hamper and a chef on NYE itself.",
    host: m("Eliza F", 5),
    members: [
      m("Eliza F", 5),
      m("Maxi G", 6),
      m("Cara N", 7),
      m("Ben O", 0),
      m("Tilly J", 1),
      m("Asha P", 2),
    ],
    capacity: 10,
    pricePerPerson: 180,
    marketPricePerPerson: 320,
    cadence: "one-off",
    status: "open",
    location: "Cotswolds, UK",
    startsAt: "Tue 30 Dec → Fri 2 Jan",
    tags: ["nye", "travel", "airbnb", "manor"],
    visibility: "public",
    vibeGradient: "from-lavender via-crew-purple to-sky",
  },
  {
    id: "7",
    slug: "coachella-pod-2026",
    name: "Coachella Pod 2026",
    emoji: "🌵",
    category: "travel",
    tagline: "6-pod glamping + shared shuttle from LA.",
    description:
      "Weekend 1. Glamping tents, shuttles each way to Indio, ice deliveries twice a day. We've got 2 spots left.",
    host: m("Naveen K", 6),
    members: [
      m("Naveen K", 6),
      m("Romy C", 7),
      m("Tariq J", 0),
      m("Mei L", 1),
    ],
    capacity: 6,
    pricePerPerson: 450,
    marketPricePerPerson: 720,
    cadence: "one-off",
    status: "almost-full",
    location: "Indio, CA",
    startsAt: "Fri 10 Apr 2026",
    tags: ["festival", "travel", "music"],
    visibility: "public",
    vibeGradient: "from-crew-coral via-crew-gold to-green",
  },
  {
    id: "8",
    slug: "museum-bundle-london",
    name: "Tate + V&A + Design Museum bundle",
    emoji: "🖼️",
    category: "group-buys",
    tagline: "Three big exhibitions. Group rate. One weekend.",
    description:
      "Group admission to three flagship exhibitions over a single weekend. Skip-the-queue lanes included for groups of 6+.",
    host: m("Phoebe A", 7),
    members: [
      m("Phoebe A", 7),
      m("Greg N", 0),
      m("Iris D", 1),
      m("Jonah V", 2),
    ],
    capacity: 6,
    pricePerPerson: 32,
    marketPricePerPerson: 58,
    cadence: "one-off",
    status: "open",
    location: "South Kensington / South Bank",
    startsAt: "Sat 21 Jun – Sun 22 Jun",
    tags: ["museum", "culture", "weekend"],
    visibility: "public",
    vibeGradient: "from-sky via-lavender to-pink",
  },
  {
    id: "9",
    slug: "classpass-family",
    name: "ClassPass Family",
    emoji: "🧘",
    category: "subscriptions",
    tagline: "Five seats. 60 credits each. Hot yoga friendly.",
    description:
      "We split the corporate family plan. Spin, reformer Pilates, hot yoga, boxing — your call.",
    host: m("Ravi B", 0),
    members: [m("Ravi B", 0), m("Issy K", 1), m("Helena W", 2)],
    capacity: 5,
    pricePerPerson: 42,
    marketPricePerPerson: 89,
    cadence: "monthly",
    status: "open",
    tags: ["fitness", "yoga", "subscription"],
    visibility: "public",
    vibeGradient: "from-green via-crew-gold to-pink",
  },
  {
    id: "10",
    slug: "soho-pub-crawl",
    name: "Tour de Soho — pub crawl",
    emoji: "🍻",
    category: "events",
    tagline: "Eight stops. One token per pint. £18 a head.",
    description:
      "Pre-arranged drink tokens at 8 Soho pubs. Faster lines, group rate, t-shirts at the start.",
    host: m("Ollie M", 1),
    members: [
      m("Ollie M", 1),
      m("Frida T", 2),
      m("Wes R", 3),
      m("Casey D", 4),
      m("Pearl H", 5),
      m("Idris O", 6),
    ],
    capacity: 12,
    pricePerPerson: 18,
    marketPricePerPerson: 38,
    cadence: "one-off",
    status: "open",
    location: "Soho, London",
    startsAt: "Sat 28 Jun · 18:00",
    tags: ["pub", "soho", "drinks"],
    visibility: "public",
    vibeGradient: "from-crew-gold via-crew-coral to-blush",
  },
  {
    id: "11",
    slug: "youtube-premium-fam",
    name: "YouTube Premium — Fam Plan",
    emoji: "📺",
    category: "subscriptions",
    tagline: "No ads. No nags. £3.79 each.",
    description:
      "Group of 5 splitting the family plan. UK accounts only. Auto-debits on the 1st.",
    host: m("Henna J", 2),
    members: [m("Henna J", 2), m("Mark V", 3), m("Sue R", 4), m("Bea X", 5)],
    capacity: 5,
    pricePerPerson: 3.79,
    marketPricePerPerson: 12.99,
    cadence: "monthly",
    status: "almost-full",
    tags: ["streaming", "subscription"],
    visibility: "public",
    vibeGradient: "from-crew-pink via-blush to-crew-coral",
  },
  {
    id: "12",
    slug: "wagamama-bulk-bento",
    name: "Wagamama Bulk Bento",
    emoji: "🍱",
    category: "group-buys",
    tagline: "Catering bundle: 20 bento. Office-friendly. -38%.",
    description:
      "Pre-order 20 bentos at corporate rate, delivered to your office. Pay your slice, no spreadsheet maths.",
    host: m("Riya P", 3),
    members: [m("Riya P", 3), m("Charlie D", 4), m("Petra L", 5)],
    capacity: 20,
    pricePerPerson: 9.5,
    marketPricePerPerson: 15.5,
    cadence: "one-off",
    status: "open",
    tags: ["food", "office", "lunch"],
    visibility: "public",
    vibeGradient: "from-orange via-pink to-blush",
  },
  {
    id: "13",
    slug: "wimbledon-debentures",
    name: "Wimbledon Debentures × 4",
    emoji: "🎾",
    category: "events",
    tagline: "Centre court. Day three. Strawberries included.",
    description:
      "Group buy from a debenture-holder syndicate. £390 each — about half of secondary.",
    host: m("Diana K", 4),
    members: [m("Diana K", 4), m("Stuart V", 5), m("Ade R", 6)],
    capacity: 4,
    pricePerPerson: 390,
    marketPricePerPerson: 780,
    cadence: "one-off",
    status: "almost-full",
    location: "All England Club",
    startsAt: "Wed 2 Jul",
    tags: ["tennis", "wimbledon", "summer"],
    visibility: "public",
    vibeGradient: "from-green via-sky to-lavender",
  },
  {
    id: "14",
    slug: "ski-chalet-morzine",
    name: "Ski Chalet — Morzine",
    emoji: "⛷️",
    category: "travel",
    tagline: "12-bed catered chalet. Week 7 Feb 2026.",
    description:
      "Half-board, hot tub, three minutes from the Pleney lift. £820 each, lift pass extra.",
    host: m("Will F", 5),
    members: [
      m("Will F", 5),
      m("Lou C", 6),
      m("Kim B", 7),
      m("Jacob H", 0),
      m("Sienna T", 1),
      m("Marta V", 2),
    ],
    capacity: 12,
    pricePerPerson: 820,
    marketPricePerPerson: 1290,
    cadence: "one-off",
    status: "open",
    location: "Morzine, France",
    startsAt: "Sat 7 Feb 2026",
    tags: ["ski", "travel", "winter"],
    visibility: "public",
    vibeGradient: "from-sky via-crew-purple to-lavender",
  },
  {
    id: "15",
    slug: "private-spotify-cousins",
    name: "Family Spotify (cousins only)",
    emoji: "👨‍👩‍👧‍👦",
    category: "subscriptions",
    tagline: "Just the cousins. Locked in. Cheap as.",
    description:
      "Private crew of 6 cousins splitting Spotify Family. Closed group, invite-only.",
    host: m("You", 0),
    members: [m("You", 0), m("Cousin A", 1), m("Cousin B", 2), m("Cousin C", 3), m("Cousin D", 4), m("Cousin E", 5)],
    capacity: 6,
    pricePerPerson: 2,
    marketPricePerPerson: 11.99,
    cadence: "monthly",
    status: "full",
    tags: ["music", "family", "subscription"],
    visibility: "private",
    joined: true,
    vibeGradient: "from-crew-purple via-crew-pink to-crew-gold",
  },
  {
    id: "16",
    slug: "private-flat-bills",
    name: "Flat 4B — bills split",
    emoji: "🏠",
    category: "subscriptions",
    tagline: "Wi-Fi, Netflix, council tax. Sorted.",
    description:
      "Three flatmates auto-splitting bills on the 28th. No more 'remind me Tuesday' Whatsapps.",
    host: m("You", 0),
    members: [m("You", 0), m("Flatmate A", 6), m("Flatmate B", 7)],
    capacity: 3,
    pricePerPerson: 145,
    marketPricePerPerson: 0,
    cadence: "monthly",
    status: "full",
    tags: ["bills", "housing", "flatmates"],
    visibility: "private",
    joined: true,
    vibeGradient: "from-lavender via-sky to-pink",
  },
  {
    id: "17",
    slug: "private-coachella-2026",
    name: "Coachella 2026 — squad",
    emoji: "🌵",
    category: "travel",
    tagline: "Already booked. Final balance due Mar 1.",
    description:
      "You + 5 friends, glamping pod, shared shuttle, ice. Auto-splits the final payment in March.",
    host: m("You", 0),
    members: [m("You", 0), m("Squad A", 1), m("Squad B", 2), m("Squad C", 3), m("Squad D", 4), m("Squad E", 5)],
    capacity: 6,
    pricePerPerson: 450,
    marketPricePerPerson: 720,
    cadence: "one-off",
    status: "full",
    location: "Indio, CA",
    startsAt: "Fri 10 Apr 2026",
    tags: ["festival", "travel"],
    visibility: "private",
    joined: true,
    vibeGradient: "from-crew-coral via-crew-gold to-green",
  },
];

export function getCrew(slug: string): Crew | undefined {
  return crews.find((c) => c.slug === slug);
}

export function crewsByCategory(category: Category, opts?: { visibility?: "public" | "private" }) {
  return crews.filter(
    (c) =>
      c.category === category &&
      (opts?.visibility ? c.visibility === opts.visibility : true),
  );
}

export function publicCrews() {
  return crews.filter((c) => c.visibility === "public");
}

export function myCrews() {
  return crews.filter((c) => c.joined);
}

export function calcSavings(crew: Crew) {
  if (crew.marketPricePerPerson <= 0) return null;
  const diff = crew.marketPricePerPerson - crew.pricePerPerson;
  const pct = Math.round((diff / crew.marketPricePerPerson) * 100);
  return { amount: diff, pct };
}
