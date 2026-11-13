import Image from "next/image";
import Flourish from "@/components/Flourish";
import photo from "../../public/maya-nathan.jpg";
import Nav from "@/components/Nav";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Landing */}
      <section className="relative flex min-h-svh flex-col overflow-x-clip">
        <Nav />

        <div className="flex flex-1 flex-col items-center justify-center px-6 pb-28 pt-4 lg:pb-24">
          <h1 className="w-[min(88vw,520px)]">
            <span className="sr-only">Maya &amp; Nathan</span>
            {/* names set on a gentle arc */}
            <svg viewBox="0 0 600 150" aria-hidden="true" className="w-full overflow-visible">
              <path id="name-arc" d="M 40 135 Q 300 45 560 135" fill="none" />
              <text
                className="font-script fill-ink"
                fontSize="66"
                textAnchor="middle"
              >
                <textPath href="#name-arc" startOffset="50%">
                  Maya &amp; Nathan
                </textPath>
              </text>
            </svg>
          </h1>

          <div className="relative mt-6 flex items-center gap-2 sm:mt-8 sm:gap-8">
            <Flourish className="h-[min(48svh,46vw)] max-h-[520px] lg:h-[min(52svh,600px)] lg:max-h-none w-auto shrink-0 text-ink" />

            <div className="sketch-border relative aspect-[4/5] w-[min(46vw,32svh,340px)] lg:w-[min(40vw,40svh,460px)] rotate-1 overflow-hidden border-2 border-ink">
              <Image
                src={photo}
                alt="Maya and Nathan smiling at each other through an oval garden trellis"
                fill
                preload
                placeholder="blur"
                sizes="(min-width: 1024px) 460px, 340px"
                className="object-cover"
              />
            </div>

            <Flourish className="h-[min(48svh,46vw)] max-h-[520px] lg:h-[min(52svh,600px)] lg:max-h-none w-auto shrink-0 -scale-x-100 text-ink" />
          </div>

          <p className="font-script mt-6 text-center text-3xl sm:mt-8 sm:text-4xl rotate-1">
            are getting married
          </p>
        </div>
      </section>

      {/* Date · Location */}
      <section className="relative bg-petal">
        {/* wavy, hand-cut top edge */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 40"
          preserveAspectRatio="none"
          className="absolute -top-[39px] left-0 h-10 w-full text-petal"
        >
          <path
            d="M0 22 C 120 8, 240 34, 380 20 S 640 6, 780 22 S 1040 36, 1200 16 L1200 40 L0 40 Z"
            fill="currentColor"
          />
        </svg>

        <div className="flex flex-col items-center gap-8 px-6 py-20 text-center sm:py-24">
          <p className="font-nav flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-2xl sm:text-3xl">
            <span>September 18, 2027</span>
            <span aria-hidden="true" className="size-1.5 rounded-full bg-ink" />
            <span>Warwick, New York</span>
          </p>

          {/* RSVP placeholder — point at the real form/link once it exists */}
          <a
            href="#"
            className="group font-nav inline-flex items-center gap-2 text-lg uppercase tracking-[0.1em] sm:text-xl"
          >
            {/* hand-drawn envelope */}
            <svg
              viewBox="0 0 40 28"
              fill="none"
              aria-hidden="true"
              className="h-4 w-auto -rotate-6 transition-transform group-hover:-rotate-12 sm:h-[18px]"
            >
              <path
                d="M3 4.5 C 13 3.6, 27 3.2, 37.2 4 C 37.6 11, 37.4 18, 36.6 24.6 C 26 25.3, 14 25.5, 3.4 24.8 C 2.8 18, 2.7 11, 3 4.5 Z"
                stroke="currentColor"
                strokeWidth={1.6}
                strokeLinejoin="round"
              />
              <path
                d="M3.4 5 C 9 9.6, 14.5 13.8, 19.8 16.2 C 25.5 13.6, 31 9.4, 36.8 4.6"
                stroke="currentColor"
                strokeWidth={1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="underline decoration-blue decoration-[1.5px] underline-offset-[6px] group-hover:decoration-ink">
              RSVP
            </span>
          </a>
        </div>
      </section>
    </main>
  );
}
