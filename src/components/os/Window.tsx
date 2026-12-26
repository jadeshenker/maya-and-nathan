"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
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

const MENU_BAR = 48;
const GAP = 8; // breathing room from the screen edges

/** Top-left position that keeps a w×h window entirely inside the viewport. */
function clampToViewport(x: number, y: number, w: number, h: number): Point {
  const maxX = window.innerWidth - w - GAP;
  const maxY = window.innerHeight - h - GAP;
  return {
    // if the window is wider/taller than the screen, pin it to the top-left
    x: Math.round(Math.max(GAP, Math.min(x, maxX))),
    y: Math.round(Math.max(MENU_BAR + GAP, Math.min(y, maxY))),
  };
}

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
    const { offsetWidth: w, offsetHeight: h } = ref.current!;
    onMove(clampToViewport(e.clientX - drag.current.dx, e.clientY - drag.current.dy, w, h));
  }

  // Keep the window fully on screen when it opens, after it changes size,
  // and whenever the browser window is resized smaller.
  useLayoutEffect(() => {
    if (!pos) return; // centered windows are kept in view by CSS
    function fit() {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const next = clampToViewport(r.left, r.top, r.width, r.height);
      if (Math.abs(next.x - r.left) > 0.5 || Math.abs(next.y - r.top) > 0.5) {
        onMove(next);
      }
    }
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [pos, onMove]);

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
      className={`absolute flex flex-col overflow-hidden border-2 border-ink bg-paper ${
        pos
          ? "max-h-[calc(100svh-64px)]"
          : // centered; on phones, sit below the icon grid so icons stay tappable
            "left-1/2 top-[248px] max-h-[calc(100svh-260px)] -translate-x-1/2 sm:top-1/2 sm:max-h-[calc(100svh-64px)] sm:-translate-y-1/2"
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
          className="grid size-6 shrink-0 place-items-center border-[1.5px] border-ink bg-paper hover:bg-blue hover:text-white"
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

// classic title-bar stripes: four thin horizontal lines
function Squiggle({ visible }: { visible: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`h-[10px] min-w-4 flex-1 bg-[repeating-linear-gradient(to_bottom,var(--color-ink)_0_1px,transparent_1px_3px)] ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
