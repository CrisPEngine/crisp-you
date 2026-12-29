import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeHero } from "@/components/crisp/HomeHero";
import { LightGraphicAlpine, PrecisionEditorial } from "@/components/crisp/creative-v2/CreativeHeroes";
import { ImmersiveAscent } from "@/components/crisp/immersive-ascent/ImmersiveAscent";
import { Ascent } from "@/components/crisp/creative-v2/Ascent";
import { creativeReviewEnabled } from "@/config/deployment";

export const metadata: Metadata = { title: "CRISP creative review", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function CreativeReview({ params }: { params: Promise<{ direction: string }> }) {
  const { direction } = await params;
  if (!creativeReviewEnabled()) notFound();
  switch (direction) {
    case "light-graphic-alpine": return <LightGraphicAlpine />;
    case "precision-editorial": return <PrecisionEditorial />;
    case "immersive-ascent": return <ImmersiveAscent />;
    case "ascent": return <Ascent />;
    case "monumental":
    case "editorial": return <HomeHero direction={direction} />;
    default: notFound();
  }
}
