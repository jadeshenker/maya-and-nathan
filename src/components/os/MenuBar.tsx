"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

const WEDDING = new Date(2027, 8, 18); // Sept 18, 2027 (local time)

function daysToGo() {
  return Math.max(0, Math.ceil((WEDDING.getTime() - Date.now()) / 86_400_000));
}

/** The bar across the top of every screen. On the desktop the names are the page's h1. */
export default function MenuBar({ home = false }: { home?: boolean }) {
  // only computed in the browser so the static page doesn't bake in a stale number
  const days = useSyncExternalStore(
    () => () => {},
    daysToGo,
    () => null,
  );

  const names = "font-script whitespace-nowrap text-lg leading-none sm:text-xl";

  return (
    <header className="relative z-10 flex h-12 shrink-0 items-center justify-between gap-4 border-b-2 border-ink bg-paper px-4 sm:px-6">
      {home ? (
        <h1 className={names}>Maya &amp; Nathan</h1>
      ) : (
        <Link href="/" className={names}>
          Maya &amp; Nathan
        </Link>
      )}
      <p className="font-nav flex items-center gap-3 whitespace-nowrap text-base sm:text-lg">
        {days !== null && (
          <span className="hidden sm:inline">{days} days to go</span>
        )}
        <span aria-hidden="true" className="hidden size-1.5 rounded-full bg-ink sm:inline-block" />
        <span>Sat, Sept 18, 2027</span>
      </p>
    </header>
  );
}
