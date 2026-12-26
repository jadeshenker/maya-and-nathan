"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { apps, type AppId } from "./apps";
import { SquiggleUnderline } from "./icons";

const FADE = 72; // px, widest the edge fade gets

/** Icon row at the bottom of the screen. Scrolls sideways when it doesn't fit. */
export default function Dock({
  current,
  className = "",
}: {
  /** the page we're on; leave out on the home page */
  current?: AppId;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const row = ref.current;
    if (!row) return;

    // on narrow screens, start with the current page's icon in view
    const link = row.querySelector<HTMLElement>('[aria-current="page"]');
    if (link) {
      const r = row.getBoundingClientRect();
      const l = link.getBoundingClientRect();
      row.scrollLeft += l.left + l.width / 2 - (r.left + r.width / 2);
    }

    // fade an edge only while there are icons hidden past it
    function updateFade() {
      if (!row) return;
      const left = Math.max(0, row.scrollLeft);
      const right = Math.max(0, row.scrollWidth - row.clientWidth - left);
      row.style.setProperty("--fade-l", `${Math.min(FADE, left * 2.5)}px`);
      row.style.setProperty("--fade-r", `${Math.min(FADE, right * 2.5)}px`);
    }
    updateFade();
    row.addEventListener("scroll", updateFade, { passive: true });
    // the icons' width changes when the web font loads, so watch them too
    const resize = new ResizeObserver(updateFade);
    resize.observe(row);
    if (row.firstElementChild) resize.observe(row.firstElementChild);
    return () => {
      row.removeEventListener("scroll", updateFade);
      resize.disconnect();
    };
  }, [current]);

  return (
    <nav aria-label="Wedding info" className={`shrink-0 border-t-2 border-ink bg-sage ${className}`}>
      <div
        ref={ref}
        className="overflow-x-auto overscroll-x-contain fade-edges [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {/* w-max + mx-auto: centered when it fits, scrollable from the first icon when it doesn't.
            Equal columns keep the icons evenly spaced; on phones 3.5 fit, so one peeks at the edge. */}
        <div className="mx-auto flex w-max px-2 py-3 sm:gap-x-6">
          {apps.map(({ id, label, Icon }) => (
            <Link
              key={id}
              href={`/${id}`}
              aria-current={id === current ? "page" : undefined}
              className="group flex w-[min(7rem,calc((100vw-0.5rem)/3.5))] shrink-0 flex-col items-center gap-1"
            >
              <Icon className="h-9 w-auto transition-transform group-hover:-rotate-6 sm:h-11" />
              <span className="font-nav whitespace-nowrap px-1.5 text-sm leading-snug sm:text-base">
                {label}
              </span>
              <SquiggleUnderline className="-mt-0.5 h-[9px] w-12 text-blue opacity-0 group-aria-[current=page]:opacity-100" />
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
