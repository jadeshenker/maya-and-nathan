"use client";

import { useRef, type ReactNode } from "react";
import { CloseScribble } from "./icons";

export type Point = { x: number; y: number };

type Props = {
  id: string;
  title: string;
  /** null = centered on screen until the user drags it */
  pos: Point | null;
  z: number;
  active: boolean;
  width: string;
  onFocus: () => void;
  onClose: () => void;
  onMove: (p: Point) => void;
  children: ReactNode;
};

const MENU_BAR = 44;

export default function Window({
  id,
  title,
  pos,
  z,
  active,
  width,
  onFocus,
  onClose,
  onMove,
  children,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const drag = useRef<{ dx: number; dy: number } | null>(null);

  function startDrag(e: React.PointerEvent) {
    if ((e.target as HTMLElement).closest("button")) return;
    const rect = ref.current!.getBoundingClientRect();
    drag.current = { dx: e.clientX - rect.left, dy: e.clientY - rect.top };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function moveDrag(e: React.PointerEvent) {
    if (!drag.current) return;
    const w = ref.current!.offsetWidth;
    // keep at least part of the window grabbable on screen
    const x = Math.min(
      Math.max(e.clientX - drag.current.dx, 60 - w),
      window.innerWidth - 60,
    );
    const y = Math.min(
      Math.max(e.clientY - drag.current.dy, MENU_BAR),
      window.innerHeight - 48,
    );
    onMove({ x, y });
  }

  function endDrag() {
    drag.current = null;
  }

  return (
    <section
      ref={ref}
      role="dialog"
      aria-labelledby={`${id}-title`}
      onPointerDown={onFocus}
      style={{ zIndex: z, width, ...(pos && { left: pos.x, top: pos.y }) }}
      className={`sketch-border-soft absolute flex flex-col overflow-hidden border-2 border-ink bg-paper shadow-[5px_6px_0_0_var(--color-ink)] ${
        pos
          ? "max-h-[calc(100svh-64px)]"
          : // centered; on phones, sit below the icon grid so icons stay tappable
            "left-1/2 top-[244px] max-h-[calc(100svh-256px)] -translate-x-1/2 sm:top-1/2 sm:max-h-[calc(100svh-64px)] sm:-translate-y-1/2"
      }`}
    >
      {/* title bar — drag handle */}
      <header
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="flex shrink-0 cursor-grab touch-none select-none items-center gap-3 border-b-2 border-ink bg-sage px-3 py-1.5 active:cursor-grabbing"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={`Close ${title}`}
          className="sketch-border grid size-6 shrink-0 place-items-center border-[1.5px] border-ink bg-paper hover:bg-blue hover:text-white"
        >
          <CloseScribble className="size-3.5" />
        </button>
        {/* scribbled "stripes" on the active window, like an old OS title bar */}
        <Squiggle visible={active} />
        <h2
          id={`${id}-title`}
          className="font-nav shrink-0 text-lg lowercase tracking-wide"
        >
          {title}
        </h2>
        <Squiggle visible={active} />
      </header>

      <div className="overflow-y-auto p-5">{children}</div>
    </section>
  );
}

function Squiggle({ visible }: { visible: boolean }) {
  return (
    <svg
      viewBox="0 0 120 12"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`h-3 min-w-4 flex-1 ${visible ? "opacity-100" : "opacity-0"}`}
    >
      <path
        d="M2 4 Q 8 1, 14 4 T 26 4 T 38 4 T 50 4 T 62 4 T 74 4 T 86 4 T 98 4 T 110 4 T 118 4 M2 9 Q 8 6, 14 9 T 26 9 T 38 9 T 50 9 T 62 9 T 74 9 T 86 9 T 98 9 T 110 9 T 118 9"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
