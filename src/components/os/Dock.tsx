"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { apps, type AppId } from "./apps";

/** Icon row at the bottom of each page. Scrolls sideways when it doesn't fit. */
export default function Dock({ current }: { current: AppId }) {
  const ref = useRef<HTMLElement>(null);

  // on narrow screens, start with the current page's icon in view
  useLayoutEffect(() => {
    const nav = ref.current;
    const link = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !link) return;
    const n = nav.getBoundingClientRect();
    const l = link.getBoundingClientRect();
    nav.scrollLeft += l.left + l.width / 2 - (n.left + n.width / 2);
  }, [current]);

  return (
    <nav
      ref={ref}
      aria-label="Wedding info"
      className="shrink-0 overflow-x-auto overscroll-x-contain border-t-2 border-ink bg-sage [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {/* w-max + mx-auto: centered when it fits, scrollable from the first icon when it doesn't */}
      <div className="mx-auto flex w-max px-2 py-3 sm:gap-x-6">
        {apps.map(({ id, label, Icon }) => (
          <Link
            key={id}
            href={`/${id}`}
            aria-current={id === current ? "page" : undefined}
            className="group flex min-w-14 flex-col items-center gap-1 sm:w-28"
          >
            <Icon className="h-9 w-auto transition-transform group-hover:-rotate-6 sm:h-11" />
            <span className="font-nav whitespace-nowrap rounded-md px-1.5 text-sm leading-snug sm:text-base group-aria-[current=page]:bg-blue group-aria-[current=page]:text-white">
              {label}
            </span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
