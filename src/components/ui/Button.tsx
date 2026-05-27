import clsx from "clsx";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "gradient";
type Size = "sm" | "md" | "lg";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  children: ReactNode;
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm gap-1.5",
  md: "h-11 px-6 gap-2",
  lg: "h-14 px-8 text-lg gap-2.5",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  disabled,
  leftIcon,
  rightIcon,
  children,
  ...props
}: Props) {
  return (
    <button
      type="button"
      disabled={disabled}
      className={clsx(
        "relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full font-medium transition-all duration-200 outline-none",
        "focus-visible:ring-2 focus-visible:ring-offset-2",
        "disabled:cursor-default disabled:opacity-50",
        sizes[size],
        variant === "primary" && [
          "bg-cocoa text-bone shadow-[0_8px_24px_-12px_rgba(71,32,28,0.6)]",
          "hover:opacity-90 hover:-translate-y-px focus-visible:ring-cocoa",
        ],
        variant === "secondary" && [
          "border-2 border-cocoa bg-transparent text-cocoa",
          "hover:bg-cocoa/5 focus-visible:ring-cocoa",
        ],
        variant === "ghost" && [
          "bg-cocoa/5 text-cocoa",
          "hover:bg-cocoa/10 focus-visible:ring-cocoa/30",
        ],
        variant === "gradient" && [
          "bg-crew-gradient text-white font-semibold shadow-[0_10px_30px_-10px_rgba(181,139,255,0.65)]",
          "hover:-translate-y-px focus-visible:ring-crew-purple",
        ],
        className,
      )}
      {...props}
    >
      {leftIcon && <span className="flex items-center">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="flex items-center">{rightIcon}</span>}
    </button>
  );
}
