import { cn } from "@/lib/utils";

export type ClaimStatus = "Available" | "Final verification" | "In development" | "Planned" | "Illustrative" | "Verified";

type StatusTagProps = {
  status: ClaimStatus;
  label?: string;
  surface?: "light" | "dark";
  className?: string;
};

/**
 * Architectural status indicator for Claims Register governance.
 * Sharp 2px radius, WCAG AA contrast on both Alpine (light) and Mineral (dark) surfaces.
 */
export function StatusTag({
  status,
  label,
  surface = "light",
  className,
}: StatusTagProps) {
  const text = label ?? status;

  const styles: Record<ClaimStatus, string> =
    surface === "dark"
      ? {
          Available: "border-[#D4F53C] text-[#D4F53C] bg-[#101412]",
          "Final verification": "border-[#D4F53C] text-[#F5F4ED] bg-[#101412]",
          "In development": "border-[#A8B9C4] text-[#F5F4ED] bg-[#101412]",
          Planned: "border-[#A8B9C4]/50 text-[#A8B9C4] bg-[#101412]",
          Illustrative: "border-[#F5F4ED]/40 text-[#F5F4ED] bg-[#101412]",
          Verified: "border-[#D4F53C] bg-[#D4F53C] text-[#172522]",
        }
      : {
          Available: "border-[#172522] bg-[#172522] text-[#D4F53C]",
          "Final verification": "border-[#172522] bg-[#D4F53C] text-[#172522]",
          "In development": "border-[#172522] bg-[#F5F4ED] text-[#172522]",
          Planned: "border-[#52655C] bg-transparent text-[#172522]",
          Illustrative: "border-[#172522]/30 bg-[#F5F4ED] text-[#172522]",
          Verified: "border-[#172522] bg-[#D4F53C] text-[#172522]",
        };

  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-[2px] border px-2 py-0.5 font-display text-[13px] font-semibold leading-[1.35]",
        styles[status],
        className,
      )}
    >
      {text}
    </span>
  );
}
