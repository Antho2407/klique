import clsx from "clsx";
import type { HTMLAttributes, ReactNode } from "react";

type Props = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  hover?: boolean;
};

export function Card({ children, hover, className, ...props }: Props) {
  return (
    <div
      className={clsx(
        "rounded-2xl bg-white/80 backdrop-blur-md border border-cocoa/5 shadow-[0_1px_2px_rgba(71,32,28,0.04),_0_8px_28px_-12px_rgba(71,32,28,0.12)]",
        hover &&
          "transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_2px_4px_rgba(71,32,28,0.06),_0_16px_40px_-12px_rgba(71,32,28,0.18)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
