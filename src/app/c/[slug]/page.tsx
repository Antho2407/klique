import { notFound } from "next/navigation";
import { getCrew, crews } from "@/lib/mock-data";
import { CrewDetailClient } from "./CrewDetailClient";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return crews.map((c) => ({ slug: c.slug }));
}

export default async function CrewPage({ params }: Props) {
  const { slug } = await params;
  const crew = getCrew(slug);
  if (!crew) notFound();
  return <CrewDetailClient crew={crew} />;
}
