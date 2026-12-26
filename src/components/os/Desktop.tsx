import Image from "next/image";
import photo from "../../../public/maya-nathan-beach.jpg";
import { apps } from "./apps";
import Dock from "./Dock";
import { AppLink, CloseTarget } from "./links";
import MenuBar from "./MenuBar";

export default function Desktop() {
  return (
    <div className="relative flex h-svh flex-col overflow-hidden">
      <MenuBar />
      <CloseTarget />

      {/* desktop picture — sits behind everything, centered */}
      <figure className="pointer-events-none flex min-h-0 flex-1 flex-col items-center justify-center sm:absolute sm:inset-x-0 sm:bottom-6 sm:top-12">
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

        <div className="relative mt-4 aspect-[4/3] w-[min(88vw,calc((100svh-340px)*1.333))] sm:mt-6 sm:w-[min(60vw,62svh,640px)]">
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

      {/* desktop icons — each opens its own page (phones get the dock instead) */}
      <nav
        aria-label="Wedding info"
        className="absolute left-4 top-16 hidden gap-y-5 sm:grid"
      >
        {apps.map(({ id, label, Icon }) => (
          <AppLink
            key={id}
            id={id}
            className="group flex w-24 flex-col items-center gap-1"
          >
            <Icon className="h-14 w-auto transition-transform group-hover:-rotate-6" />
            <span className="font-nav rounded-md px-1.5 text-center text-base leading-snug group-active:bg-blue group-active:text-white">
              {label}
            </span>
          </AppLink>
        ))}
      </nav>
      <Dock className="sm:hidden" />
    </div>
  );
}
