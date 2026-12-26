// The "apps" on the desktop: icon, name, and what's on each one's page.
// Each id is also its URL (src/app/<id>/page.tsx).
// Anything marked TODO is placeholder copy until Maya + Nathan send details.
import type { ComponentType, ReactNode, SVGProps } from "react";
import {
  CalendarIcon,
  CarIcon,
  EnvelopeIcon,
  HouseIcon,
  QuestionIcon,
} from "./icons";

export type AppId = "day" | "travel" | "stay" | "qa" | "rsvp";

export type App = {
  id: AppId;
  label: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  body: ReactNode;
};

function Placeholder({ children }: { children: ReactNode }) {
  return <p className="text-xl text-ink/55 sm:text-2xl">{children}</p>;
}

export const apps: App[] = [
  {
    id: "day",
    label: "the day",
    Icon: CalendarIcon,
    body: (
      <>
        <p>Saturday, September 18, 2027</p>
        <p>Warwick, New York</p>
        <Placeholder>ceremony + reception times coming soon</Placeholder>
      </>
    ),
  },
  {
    id: "travel",
    label: "getting there",
    Icon: CarIcon,
    body: (
      <>
        <p>Warwick, New York</p>
        <Placeholder>directions, parking + shuttle info coming soon</Placeholder>
      </>
    ),
  },
  {
    id: "stay",
    label: "where to stay",
    Icon: HouseIcon,
    body: <Placeholder>hotel blocks + places nearby coming soon</Placeholder>,
  },
  {
    id: "qa",
    label: "q + a",
    Icon: QuestionIcon,
    body: <Placeholder>questions + answers coming soon</Placeholder>,
  },
  {
    id: "rsvp",
    label: "rsvp",
    Icon: EnvelopeIcon,
    body: (
      <>
        <p>we hope you can make it!</p>
        {/* TODO: point at the real RSVP form */}
        <a
          href="#"
          className="inline-block border-2 border-ink bg-sage px-8 py-2 uppercase tracking-[0.1em] hover:bg-blue hover:text-white"
        >
          RSVP
        </a>
      </>
    ),
  },
];
