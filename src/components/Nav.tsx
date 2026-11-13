"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home", tilt: "-rotate-2" },
  { href: "/details", label: "Wedding Details", tilt: "rotate-1" },
  { href: "/qa", label: "Q+A", tilt: "-rotate-1" },
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <nav className="relative z-10 flex items-center justify-center gap-8 px-6 pt-8 sm:gap-14 sm:pt-10">
      {links.map(({ href, label, tilt }) => (
        <Link
          key={href}
          href={href}
          aria-current={pathname === href ? "page" : undefined}
          className={`font-nav text-lg font-normal uppercase tracking-[0.1em] decoration-blue decoration-[1.5px] underline-offset-[6px] hover:underline aria-[current=page]:underline sm:text-xl ${tilt}`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
