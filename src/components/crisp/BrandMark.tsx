import { brand } from "@/config/site";
import { cn } from "@/lib/utils";

type BrandMarkVariant = "horizontal" | "vertical" | "monogram";
type BrandMarkTone = "alpine" | "mineral" | "obsidian" | "summit";

type BrandMarkProps = {
  variant?: BrandMarkVariant;
  tone?: BrandMarkTone;
  className?: string;
  decorative?: boolean;
};

const ASSET_MAP: Record<BrandMarkVariant, Record<BrandMarkTone, { src: string; width: number; height: number }>> = {
  horizontal: {
    alpine: { src: brand.horizontalAlpine, width: 427, height: 150 },
    mineral: { src: brand.horizontalMineral, width: 427, height: 150 },
    obsidian: { src: brand.horizontalObsidian, width: 427, height: 150 },
    summit: { src: brand.horizontalSummit, width: 427, height: 150 },
  },
  vertical: {
    alpine: { src: brand.verticalAlpine, width: 228, height: 213 },
    mineral: { src: brand.verticalMineral, width: 228, height: 213 },
    obsidian: { src: brand.verticalAlpine, width: 228, height: 213 },
    summit: { src: brand.verticalAlpine, width: 228, height: 213 },
  },
  monogram: {
    alpine: { src: brand.monogramAlpine, width: 909, height: 605 },
    mineral: { src: brand.monogramMineral, width: 909, height: 605 },
    obsidian: { src: brand.monogramMineral, width: 909, height: 605 },
    summit: { src: brand.monogramSummit, width: 909, height: 605 },
  },
};

/**
 * Renders the exact supplied C2 Integrated Flow SVG master files.
 * Never redraws, stretches or alters aspect ratio.
 */
export function BrandMark({
  variant = "horizontal",
  tone = "alpine",
  className,
  decorative = false,
}: BrandMarkProps) {
  const asset = ASSET_MAP[variant][tone];

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset.src}
      alt={decorative ? "" : "CRISP"}
      aria-hidden={decorative ? true : undefined}
      width={asset.width}
      height={asset.height}
      decoding="async"
      className={cn("block h-auto shrink-0 select-none", className)}
    />
  );
}
