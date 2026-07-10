"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAppState } from "@/hooks/useAppState";

const links = [
  { href: "/", label: "Home" },
  { href: "/packages", label: "Packages" },
  { href: "/free-test", label: "Free Test" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/coachroo", label: "CoachRoo" },
  { href: "/wrong-questions", label: "Wrong Questions" },
  { href: "/practice", label: "Practice" },
  { href: "/roomates", label: "RooMates" },
  { href: "/goals", label: "Goals" },
  { href: "/roorewards", label: "RooRewards" },
];

export default function NavBar() {
  const pathname = usePathname();
  const { user, loaded } = useAppState();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-extrabold text-brand-600">
          <span className="grid h-9 w-9 place-items-center rounded-2xl bg-brand-500 text-lg text-white shadow-pop">
            🦘
          </span>
          PrepRoo
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-xl px-2 py-2 text-xs font-bold transition ${
                  active
                    ? "bg-brand-50 text-brand-700"
                    : "text-ink-500 hover:bg-ink-50 hover:text-ink-800"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {loaded && (
            <div className="hidden items-center gap-2 sm:flex">
              <span className="pill bg-gold-100 text-gold-700">🔥 {user.currentStreak}d</span>
              <span className="pill bg-grape-100 text-grape-700">⭐ {user.points} pts</span>
            </div>
          )}
          <button
            aria-label="Toggle navigation"
            className="grid h-10 w-10 place-items-center rounded-xl border border-ink-100 xl:hidden"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="text-xl">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav className="grid grid-cols-2 gap-1 border-t border-ink-100 bg-white p-3 xl:hidden">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-3 py-2 text-center text-sm font-bold transition ${
                  active ? "bg-brand-50 text-brand-700" : "text-ink-500 hover:bg-ink-50"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
