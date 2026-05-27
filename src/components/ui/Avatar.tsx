import clsx from "clsx";

type Size = "xs" | "sm" | "md" | "lg";

const sizes: Record<Size, string> = {
  xs: "w-6 h-6 text-[10px]",
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-14 h-14 text-base",
};

export function Avatar({
  name,
  color = "bg-crew-purple",
  size = "sm",
  ring = false,
  className,
}: {
  name: string;
  color?: string;
  size?: Size;
  ring?: boolean;
  className?: string;
}) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <span
      title={name}
      className={clsx(
        "inline-flex items-center justify-center rounded-full font-semibold text-cocoa shrink-0",
        sizes[size],
        ring && "ring-2 ring-white",
        color,
        className,
      )}
    >
      {initials}
    </span>
  );
}
