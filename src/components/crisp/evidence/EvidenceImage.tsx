import type { Capture } from "@/content/product-evidence";

/** Art-directed crop of a genuine capture: the narrow file keeps text legible on phones. */
export function EvidenceImage({ capture, className, eager = false, narrowOnly = false }: {
  capture: Capture; className?: string; eager?: boolean; narrowOnly?: boolean;
}) {
  const base = narrowOnly ? capture.narrow : capture.wide;
  return (
    <picture className={className}>
      {capture.tight && <source media="(max-width: 599px)" srcSet={capture.tight.src} width={capture.tight.width} height={capture.tight.height} />}
      {!narrowOnly && <source media="(max-width: 899px)" srcSet={capture.narrow.src} width={capture.narrow.width} height={capture.narrow.height} />}
      { }
      <img src={base.src} width={base.width} height={base.height} alt={capture.alt}
        loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" />
    </picture>
  );
}
