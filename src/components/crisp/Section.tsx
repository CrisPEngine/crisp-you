import { cn } from "@/lib/utils";

type SectionTone = "alpine" | "snow" | "mineral";

type SectionProps = {
  children: React.ReactNode;
  id?: string;
  tone?: SectionTone;
  borderTop?: boolean;
  className?: string;
  containerClassName?: string;
  compact?: boolean;
};

const TONE_CLASSES: Record<SectionTone, string> = {
  alpine: "bg-[var(--color-alpine)] text-[var(--color-mineral)]",
  snow: "bg-[var(--color-snow)] text-[var(--color-mineral)]",
  mineral: "bg-[var(--color-mineral)] text-[var(--color-alpine)]",
};

export function Section({
  children,
  id,
  tone = "alpine",
  borderTop = false,
  className,
  containerClassName,
  compact = false,
}: SectionProps) {
  return (
    <section
      id={id}
      data-crisp-theme={tone === "mineral" ? "mineral" : undefined}
      className={cn(
        TONE_CLASSES[tone],
        borderTop && (tone === "mineral" ? "border-t border-[var(--color-dark-line)]" : "border-t border-[var(--color-line)]"),
        compact ? "py-[var(--section-compact)]" : "py-[var(--section-space)]",
        className,
      )}
    >
      <div className={cn("crisp-container", containerClassName)}>{children}</div>
    </section>
  );
}

type SectionHeaderProps = {
  eyebrow?: string;
  heading: string;
  body?: string;
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeader({
  eyebrow,
  heading,
  body,
  tone = "light",
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow ? (
        <p
          className={cn(
            "mb-3 font-display text-xs font-semibold uppercase tracking-[0.12em]",
            tone === "dark" ? "text-[#D4F53C]" : "text-[#52655C]",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "crisp-h2",
          tone === "dark" ? "text-[#F5F4ED]" : "text-[#172522]",
        )}
      >
        {heading}
      </h2>
      {body ? (
        <p
          className={cn(
            "crisp-body mt-4 max-w-[64ch]",
            tone === "dark" ? "text-[#A8B9C4]" : "text-[#52655C]",
          )}
        >
          {body}
        </p>
      ) : null}
    </div>
  );
}
