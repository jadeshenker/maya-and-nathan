import type { Metadata } from "next";
import Link from "next/link";
import { apps, type AppId } from "./apps";
import Dock from "./Dock";
import { CloseScribble } from "./icons";
import MenuBar from "./MenuBar";

function getApp(id: AppId) {
  return apps.find((a) => a.id === id)!;
}

export function appMetadata(id: AppId): Metadata {
  return { title: `${getApp(id).label} · Maya & Nathan` };
}

/** One "app" as a full page: a maximized window with a dock for hopping between pages. */
export default function AppPage({ id }: { id: AppId }) {
  const { label, Icon, body } = getApp(id);

  return (
    <div className="flex min-h-svh flex-col bg-paper">
      <MenuBar />

      {/* title bar */}
      <div className="flex shrink-0 items-center gap-3 border-b-2 border-ink bg-sage px-3 py-1.5 sm:px-5">
        <Link
          href="/"
          aria-label={`Close ${label} and go back home`}
          className="relative grid size-7 shrink-0 place-items-center border-[1.5px] border-ink bg-paper after:absolute after:-inset-2 hover:bg-blue hover:text-white"
        >
          <CloseScribble className="size-4" />
        </Link>
        <Stripes />
        <h1 className="font-nav shrink-0 text-xl lowercase tracking-wide sm:text-2xl">{label}</h1>
        <Stripes />
      </div>

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center gap-8 px-6 py-12 text-center sm:py-16">
        <Icon className="h-20 w-auto -rotate-6 sm:h-28" />
        <div className="font-nav space-y-4 text-balance text-2xl sm:text-3xl">{body}</div>
      </main>

      <Dock current={id} />
    </div>
  );
}

// classic title-bar stripes: four thin horizontal lines
function Stripes() {
  return (
    <span
      aria-hidden="true"
      className="h-[10px] min-w-4 flex-1 bg-[repeating-linear-gradient(to_bottom,var(--color-ink)_0_1px,transparent_1px_3px)]"
    />
  );
}
