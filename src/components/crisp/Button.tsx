"use client";

import Link from "next/link";
import { trackEvent, type AnalyticsEvent, type AnalyticsPayload } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "dark-secondary" | "ghost" | "dark-ghost";
type ButtonSize = "md" | "lg";

type CrispButtonProps = {
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  event?: AnalyticsEvent;
  eventProps?: AnalyticsPayload;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  "aria-busy"?: boolean;
};

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  // Mineral text on Summit Lime: 12.78:1 WCAG AAA
  primary:
    "bg-[#D4F53C] text-[#172522] border border-[#D4F53C] hover:bg-[#c5e62f] hover:border-[#c5e62f] focus-visible:outline-[#172522]",
  // Mineral on Alpine light surface
  secondary:
    "bg-transparent text-[#172522] border border-[#172522] hover:bg-[#172522] hover:text-[#F5F4ED] focus-visible:outline-[#172522]",
  // Alpine on Mineral dark surface
  "dark-secondary":
    "bg-transparent text-[#F5F4ED] border border-[#A8B9C4]/50 hover:border-[#F5F4ED] hover:bg-[#F5F4ED]/10 focus-visible:outline-[#D4F53C]",
  ghost:
    "bg-transparent text-[#172522] underline-offset-4 hover:underline focus-visible:outline-[#172522]",
  "dark-ghost":
    "bg-transparent text-[#F5F4ED] underline-offset-4 hover:underline focus-visible:outline-[#D4F53C]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: "min-h-11 px-5 py-2.5 text-[15px] leading-[20px]",
  lg: "min-h-12 px-6 py-3 text-[16px] leading-[22px]",
};

export function CrispButton({
  children,
  href,
  external,
  variant = "primary",
  size = "md",
  className,
  event,
  eventProps,
  onClick,
  type = "button",
  disabled,
  "aria-busy": ariaBusy,
}: CrispButtonProps) {
  const baseClasses = cn(
    "inline-flex items-center justify-center gap-2 rounded-[4px] font-display font-semibold tracking-[-0.01em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none",
    VARIANT_CLASSES[variant],
    variant === "ghost" || variant === "dark-ghost" ? "min-h-11 px-2 py-2 text-[15px]" : SIZE_CLASSES[size],
    className,
  );

  const handleClick = () => {
    if (event) {
      trackEvent(event, eventProps);
    }
    onClick?.();
  };

  if (href) {
    const isExternal = external ?? (href.startsWith("http") || href.startsWith("mailto:"));
    if (isExternal) {
      return (
        <a
          href={href}
          target={href.startsWith("mailto:") ? undefined : "_blank"}
          rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
          onClick={handleClick}
          className={baseClasses}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} onClick={handleClick} className={baseClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      aria-busy={ariaBusy}
      onClick={handleClick}
      className={baseClasses}
    >
      {children}
    </button>
  );
}
