import { crews, type Crew } from "./mock-data";

const keywords: Record<string, string[]> = {
  f1: ["f1", "formula", "race", "racing", "grand prix", "lando", "hamilton"],
  football: ["football", "euros", "premier league", "worldcup", "soccer", "pub"],
  spotify: ["spotify", "music", "playlist", "streaming", "audio"],
  gym: ["gym", "fitness", "workout", "puregym", "classgym", "exercise"],
  concert: ["concert", "gig", "live music", "tickets", "beyonce", "beyoncé"],
  travel: ["travel", "airbnb", "trip", "holiday", "vacation", "abroad", "hotel", "chalet", "manor", "cotswolds", "ski", "coachella", "festival"],
  food: ["food", "lunch", "dinner", "restaurant", "bento", "wagamama", "eat"],
  museum: ["museum", "art", "culture", "tate", "v&a", "exhibition"],
  subscription: ["subscription", "split", "share", "netflix", "youtube", "classpass"],
  pub: ["pub", "drinks", "beer", "pint", "crawl", "soho", "bar"],
  tennis: ["tennis", "wimbledon", "centre court"],
};

function scoreQuery(crew: Crew, query: string): number {
  const q = query.toLowerCase();
  const text = [
    crew.name,
    crew.tagline,
    crew.description,
    crew.category,
    ...(crew.tags ?? []),
    crew.location ?? "",
  ]
    .join(" ")
    .toLowerCase();

  let score = 0;

  // Direct word match
  const words = q.split(/\s+/).filter(Boolean);
  for (const word of words) {
    if (text.includes(word)) score += 3;
  }

  // Keyword synonym expansion
  for (const [, synonyms] of Object.entries(keywords)) {
    const matchesSynonym = synonyms.some((s) => q.includes(s));
    if (matchesSynonym) {
      const matchesCrew = synonyms.some((s) => text.includes(s));
      if (matchesCrew) score += 2;
    }
  }

  return score;
}

export async function searchCrews(query: string): Promise<Crew[]> {
  // Simulate AI thinking
  await new Promise((resolve) => setTimeout(resolve, 700));

  if (!query.trim()) return [];

  const publicCrews = crews.filter((c) => c.visibility === "public");
  const scored = publicCrews
    .map((c) => ({ crew: c, score: scoreQuery(c, query) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.map(({ crew }) => crew).slice(0, 8);
}

export const suggestedPrompts = [
  "F1 with mates in London 🏎️",
  "Shared Spotify for the group 🎧",
  "Weekend away somewhere nice ✈️",
  "Gym that doesn't break the bank 💪",
  "Concert tickets without the markup 🎟️",
  "Watch the Euros somewhere fun ⚽",
];
