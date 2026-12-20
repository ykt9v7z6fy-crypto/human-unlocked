import type { Metadata } from "next";
import { PillarView } from "@/components/PillarView";
import { getPillar } from "@/lib/content";

const pillar = getPillar("potential");

export const metadata: Metadata = {
  title: pillar.name,
  description: pillar.dek,
};

export default function PotentialPage() {
  return <PillarView pillar={pillar} />;
}
