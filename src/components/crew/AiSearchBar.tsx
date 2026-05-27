"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import clsx from "clsx";
import { Sparkles, ArrowRight } from "lucide-react";

type Props = {
  placeholder?: string;
  autoFocus?: boolean;
  className?: string;
};

export function AiSearchBar({
  placeholder = 'Ask Crew anything… "F1 with mates in London"',
  autoFocus,
  className,
}: Props) {
  const router = useRouter();
  const [value, setValue] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!value.trim()) return;
    router.push(`/search?q=${encodeURIComponent(value.trim())}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={clsx(
        "relative flex items-center rounded-2xl border border-cocoa/10 bg-white shadow-[0_2px_16px_-6px_rgba(71,32,28,0.12)] overflow-hidden",
        className,
      )}
    >
      <span className="pl-4 text-crew-purple shrink-0">
        <Sparkles size={18} />
      </span>
      <input
        type="text"
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="flex-1 bg-transparent px-3 py-3.5 text-small text-cocoa placeholder:text-mute outline-none"
      />
      {value && (
        <button
          type="submit"
          className="m-1 flex h-9 w-9 items-center justify-center rounded-xl bg-cocoa text-bone hover:opacity-90 transition-opacity shrink-0"
        >
          <ArrowRight size={16} />
        </button>
      )}
    </form>
  );
}
