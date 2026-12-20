import type { Metadata } from "next";
import { PillarView } from "@/components/PillarView";
import { getPillar } from "@/lib/content";
import { PatternsReflection } from "@/components/PatternsReflection";
const pillar = getPillar("mind");

export const metadata: Metadata = {
  title: pillar.name,
  description: pillar.dek,
};

export default function MindPage() {
  return <PillarView pillar={pillar} />;
}
