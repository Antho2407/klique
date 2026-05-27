"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { Users, Search, Compass } from "lucide-react";

const navItems = [
  { href: "/browse", label: "Discover", icon: Compass },
  { href: "/search", label: "Ask Klique", icon: Search },
  { href: "/my-crews", label: "My Kliques", icon: Users },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-cocoa/5 bg-cream/80 backdrop-blur-md">
      <div className="mx-auto max-w-5xl px-4 h-14 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-h4 shrink-0">
          <span className="text-2xl">🫂</span>
          <span>
            <span className="text-gradient font-display italic">Klique</span>
          </span>
        </Link>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={clsx(
                "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-small transition-all",
                pathname === href || pathname.startsWith(href + "/")
                  ? "bg-cocoa text-bone font-medium"
                  : "text-slate hover:text-cocoa hover:bg-cocoa/5",
              )}
            >
              <Icon size={14} />
              {label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <Link
              href="/browse"
              className="rounded-full bg-crew-gradient text-white text-small font-semibold px-4 py-2 hover:opacity-90 transition-opacity shadow-[0_4px_14px_-6px_rgba(181,139,255,0.7)]"
            >
              Find a klique
            </Link>
          </div>
          <button className="w-8 h-8 rounded-full bg-crew-purple/30 text-tiny font-bold text-cocoa flex items-center justify-center">
            AM
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <div className="md:hidden flex border-t border-cocoa/5">
        {navItems.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={clsx(
              "flex-1 flex flex-col items-center gap-0.5 py-2 text-[10px]",
              pathname === href
                ? "text-cocoa font-medium"
                : "text-mute",
            )}
          >
            <Icon size={16} />
            {label}
          </Link>
        ))}
      </div>
    </header>
  );
}
