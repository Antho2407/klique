import clsx from "clsx";
import type { ReactNode } from "react";

type Tone = "neutral" | "success" | "warning" | "danger" | "purple" | "coral" | "gold" | "sky";

const tones: Record<Tone, string> = {
  neutral: "bg-cocoa/10 text-cocoa",
  success: "bg-green/60 text-cocoa",
  warning: "bg-orange/70 text-cocoa",
  danger: "bg-danger/15 text-danger",
  purple: "bg-lavender text-cocoa",
  coral: "bg-blush text-cocoa",
  gold: "bg-crew-gold/40 text-cocoa",
  sky: "bg-sky text-cocoa",
};

export function Badge({
  tone = "neutral",
  children,
  className,
  icon,
}: {
  tone?: Tone;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-tiny font-medium",
        tones[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
