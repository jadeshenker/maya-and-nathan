import Image from "next/image";
import Link from "next/link";
import photo from "../../../public/maya-nathan-beach.jpg";
import { apps } from "./apps";
import MenuBar from "./MenuBar";

export default function Desktop() {
  return (
    <div className="relative h-svh overflow-hidden">
      <MenuBar home />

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

      {/* desktop icons — each opens its own page */}
      <nav
        aria-label="Wedding info"
        className="grid grid-cols-3 gap-x-2 gap-y-4 p-4 sm:absolute sm:left-4 sm:top-16 sm:grid-cols-1 sm:gap-y-5 sm:p-0"
      >
        {apps.map(({ id, label, Icon }) => (
          <Link
            key={id}
            href={`/${id}`}
            className="group flex w-full flex-col items-center gap-1 sm:w-24"
          >
            <Icon className="h-12 w-auto transition-transform group-hover:-rotate-6 sm:h-14" />
            <span className="font-nav rounded-md px-1.5 text-center text-base leading-snug group-active:bg-blue group-active:text-white">
              {label}
            </span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
