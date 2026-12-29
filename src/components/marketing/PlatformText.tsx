import { formatPlatformText } from "@/config/channels";
import { cn } from "@/lib/utils";

type PlatformTextProps = {
  children: string;
  className?: string;
  as?: "span" | "p";
};

export function PlatformText({ children, className, as: Tag = "span" }: PlatformTextProps) {
  return <Tag className={cn("platform-x-text", className)}>{formatPlatformText(children)}</Tag>;
}
