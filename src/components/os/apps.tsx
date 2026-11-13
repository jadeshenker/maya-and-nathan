// The "apps" on the desktop: icon, window title, and what's inside.
// Anything marked TODO is placeholder copy until Maya + Nathan send details.
import Image from "next/image";
import type { ComponentType, ReactNode, SVGProps } from "react";
import photo from "../../../public/maya-nathan.jpg";
import {
  CalendarIcon,
  CarIcon,
  EnvelopeIcon,
  HouseIcon,
  PhotoIcon,
  QuestionIcon,
} from "./icons";

export type App = {
  id: string;
  label: string;
  title: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  width: string;
  /** where the window first opens on larger screens, as fractions of the viewport */
  spot: [number, number];
  body: ReactNode;
};

function Placeholder({ children }: { children: ReactNode }) {
  return <p className="font-nav text-lg text-ink/55">{children}</p>;
}

export const apps: App[] = [
  {
    id: "us",
    label: "us.jpg",
    title: "us.jpg",
    Icon: PhotoIcon,
    width: "min(92vw, 400px)",
    spot: [0.5, 0.5],
    body: (
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="sketch-border relative aspect-[4/5] w-full overflow-hidden border-2 border-ink">
          <Image
            src={photo}
            alt="Maya and Nathan smiling at each other through an oval garden trellis"
            fill
            preload
            placeholder="blur"
            sizes="400px"
            className="object-cover"
          />
        </div>
        <p className="font-script text-3xl">Maya &amp; Nathan</p>
        <p className="font-script -mt-3 text-2xl">are getting married</p>
      </div>
    ),
  },
  {
    id: "day",
    label: "the day",
    title: "the day",
    Icon: CalendarIcon,
    width: "min(92vw, 360px)",
    spot: [0.67, 0.08],
    body: (
      <div className="font-nav space-y-3 text-xl">
        <p>Saturday, September 18, 2027</p>
        <p>Warwick, New York</p>
        <Placeholder>ceremony + reception times coming soon</Placeholder>
      </div>
    ),
  },
  {
    id: "travel",
    label: "getting there",
    title: "getting there",
    Icon: CarIcon,
    width: "min(92vw, 360px)",
    spot: [0.11, 0.12],
    body: (
      <div className="font-nav space-y-3 text-xl">
        <p>Warwick, New York</p>
        <Placeholder>directions, parking + shuttle info coming soon</Placeholder>
      </div>
    ),
  },
  {
    id: "stay",
    label: "where to stay",
    title: "where to stay",
    Icon: HouseIcon,
    width: "min(92vw, 360px)",
    spot: [0.69, 0.5],
    body: (
      <div className="font-nav space-y-3 text-xl">
        <Placeholder>hotel blocks + places nearby coming soon</Placeholder>
      </div>
    ),
  },
  {
    id: "qa",
    label: "q + a",
    title: "q + a",
    Icon: QuestionIcon,
    width: "min(92vw, 380px)",
    spot: [0.12, 0.5],
    body: (
      <div className="font-nav space-y-4 text-xl">
        <Placeholder>questions + answers coming soon</Placeholder>
      </div>
    ),
  },
  {
    id: "rsvp",
    label: "rsvp",
    title: "rsvp",
    Icon: EnvelopeIcon,
    width: "min(92vw, 320px)",
    spot: [0.4, 0.62],
    body: (
      <div className="font-nav flex flex-col items-center gap-4 text-center text-xl">
        <EnvelopeIcon className="h-14 w-auto -rotate-6" />
        <p>we hope you can make it!</p>
        {/* TODO: point at the real RSVP form */}
        <a
          href="#"
          className="sketch-border border-2 border-ink bg-sage px-6 py-1.5 uppercase tracking-[0.1em] hover:bg-blue hover:text-white"
        >
          RSVP
        </a>
      </div>
    ),
  },
];
