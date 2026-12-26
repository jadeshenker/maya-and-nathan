"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import photo from "../../../public/maya-nathan-beach.jpg";
import { apps } from "./apps";
import Window, { type Point } from "./Window";

type OpenWindow = { id: string; pos: Point | null; z: number };

const WEDDING = new Date(2027, 8, 18); // Sept 18, 2027 (local time)

function daysToGo() {
  return Math.max(0, Math.ceil((WEDDING.getTime() - Date.now()) / 86_400_000));
}

export default function Desktop() {
  const [open, setOpen] = useState<OpenWindow[]>([]);
  const [selected, setSelected] = useState<string | null>(null);

  // only computed in the browser so the static page doesn't bake in a stale number
  const days = useSyncExternalStore(
    () => () => {},
    daysToGo,
    () => null,
  );

  const topZ = Math.max(0, ...open.map((w) => w.z));
  const activeId = open.find((w) => w.z === topZ)?.id;

  function focus(id: string) {
    setOpen((ws) =>
      ws.map((w) => (w.id === id && w.z !== topZ ? { ...w, z: topZ + 1 } : w)),
    );
  }

  function launch(id: string) {
    setSelected(id);
    if (open.some((w) => w.id === id)) return focus(id);
    const app = apps.find((a) => a.id === id)!;
    let pos: Point | null = null;
    // on bigger screens, scatter windows around; on phones, center them
    if (window.innerWidth >= 640) {
      const nudge = (open.length % 4) * 18;
      pos = {
        x: Math.round(window.innerWidth * app.spot[0]) + nudge,
        y: Math.round(Math.max(64, window.innerHeight * app.spot[1])) + nudge,
      };
    }
    setOpen((ws) => [...ws, { id, pos, z: topZ + 1 }]);
  }

  function close(id: string) {
    setOpen((ws) => ws.filter((w) => w.id !== id));
  }

  function move(id: string, pos: Point) {
    setOpen((ws) => ws.map((w) => (w.id === id ? { ...w, pos } : w)));
  }

  // Esc closes the frontmost window
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      setOpen((ws) => {
        if (!ws.length) return ws;
        const top = Math.max(...ws.map((w) => w.z));
        return ws.filter((w) => w.z !== top);
      });
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="relative h-svh overflow-hidden">
      {/* menu bar */}
      <header className="relative z-[1000] flex h-12 items-center justify-between gap-4 border-b-2 border-ink bg-paper px-4 sm:px-6">
        <h1 className="font-script whitespace-nowrap text-lg leading-none sm:text-xl">Maya &amp; Nathan</h1>
        <p className="font-nav flex items-center gap-3 whitespace-nowrap text-base sm:text-lg">
          {days !== null && (
            <span className="hidden sm:inline">{days} days to go</span>
          )}
          <span aria-hidden="true" className="hidden size-1.5 rounded-full bg-ink sm:inline-block" />
          <span>Sat, Sept 18, 2027</span>
        </p>
      </header>

      {/* desktop picture — sits behind everything, centered */}
      <figure className="pointer-events-none absolute inset-x-0 bottom-4 top-[240px] flex flex-col items-center justify-center sm:bottom-6 sm:top-12">
        {/* names on a gentle arc (the menu bar already carries the h1) */}
        <svg
          viewBox="0 0 600 150"
          aria-hidden="true"
          className="w-[min(80vw,480px)] overflow-visible"
        >
          <path id="name-arc" d="M 40 135 Q 300 45 560 135" fill="none" />
          <text className="font-script fill-ink" fontSize="66" textAnchor="middle">
            <textPath href="#name-arc" startOffset="50%">
              Maya &amp; Nathan
            </textPath>
          </text>
        </svg>

        <div className="relative mt-4 aspect-[4/3] w-[min(88vw,calc((100svh-430px)*1.333))] sm:mt-6 sm:w-[min(60vw,62svh,640px)]">
          <Image
            src={photo}
            alt="Maya and Nathan taking a sunny selfie by the sea, with mountains behind them"
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 640px) 640px, 88vw"
            className="object-cover"
          />
        </div>

        <figcaption className="font-script mt-4 text-center text-3xl sm:mt-6 sm:text-4xl rotate-1">
          are getting married
        </figcaption>
      </figure>

      {/* desktop icons */}
      <nav
        aria-label="Wedding info"
        className="grid grid-cols-3 gap-x-2 gap-y-4 p-4 sm:absolute sm:left-4 sm:top-16 sm:grid-cols-1 sm:gap-y-5 sm:p-0"
      >
        {apps.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => launch(id)}
            className="group flex w-full flex-col items-center gap-1 sm:w-24"
          >
            <Icon className="h-12 w-auto transition-transform group-hover:-rotate-6 sm:h-14" />
            <span
              className={`font-nav rounded-md px-1.5 text-base leading-snug ${
                selected === id ? "bg-blue text-white" : ""
              }`}
            >
              {label}
            </span>
          </button>
        ))}
      </nav>

      {/* windows */}
      {open.map((w) => {
        const app = apps.find((a) => a.id === w.id)!;
        return (
          <Window
            key={w.id}
            id={w.id}
            title={app.title}
            pos={w.pos}
            z={w.z}
            width={app.width}
            active={w.id === activeId}
            onFocus={() => focus(w.id)}
            onClose={() => close(w.id)}
            onMove={(p) => move(w.id, p)}
          >
            {app.body}
          </Window>
        );
      })}
    </div>
  );
}
