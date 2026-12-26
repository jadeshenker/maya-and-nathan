// Hand-drawn desktop icons. Paths are deliberately a little wobbly.
import type { SVGProps } from "react";

const base: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export function PhotoIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M7 10.5 C 18 9.6, 30 9.4, 41.2 10.2 C 41.6 19, 41.4 28, 40.8 37.4 C 30 38, 18 38.2, 7.4 37.6 C 6.8 28, 6.7 19, 7 10.5 Z" />
      <path d="M8.5 33 C 13 27, 16 24.5, 19 27.5 C 21.5 30, 23 29, 26.5 24.5 C 30 20, 34 23, 40 30" />
      <path d="M33.5 15.6 C 36 15.2, 37.2 17.6, 35.6 19.2 C 34 20.6, 31.4 19.4, 31.8 17.4 C 32 16.4, 32.8 15.8, 33.5 15.6 Z" />
    </svg>
  );
}

export function CalendarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M8 12 C 18 11.2, 30 11, 40.4 11.8 C 40.8 21, 40.6 30, 40 39.2 C 30 39.8, 18 40, 8.4 39.4 C 7.8 30, 7.7 21, 8 12 Z" />
      <path d="M8.2 19.4 C 19 18.8, 29 18.9, 40.4 19.2" />
      <path d="M16 8 L 16.2 14.6 M 32 7.8 L 32.2 14.4" />
      <path d="M19.5 25 C 21 23.6, 23 24, 23 25.6 L 23 33.4 M 19.8 33.6 L 26 33.4" />
      <path d="M29 25.2 C 31.6 23.6, 34.6 25, 33.6 27.6 C 32.8 29.6, 29.6 31.6, 28.8 33.6 L 34.4 33.4" />
    </svg>
  );
}

export function CarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M6 31.5 C 5.6 27.6, 6.6 25.4, 10 24.6 L 14.6 17.6 C 15.6 16.2, 17 15.6, 19 15.6 L 30.4 15.8 C 32.4 15.8, 33.6 16.6, 34.6 18 L 38.6 24.4 C 41.6 25, 42.6 27, 42.2 31.4 Z" />
      <path d="M10.4 24.6 C 20 24, 29 24, 38.4 24.4" />
      <path d="M24.4 16 L 24.2 24.2" />
      <path d="M14.6 31.4 C 17.8 30.8, 18.8 35.8, 15.6 36.6 C 12.6 37.2, 11.6 32.4, 14.6 31.4 Z" />
      <path d="M33.2 31.4 C 36.4 30.8, 37.4 35.8, 34.2 36.6 C 31.2 37.2, 30.2 32.4, 33.2 31.4 Z" />
    </svg>
  );
}

export function HouseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M6.4 23.4 C 12 18.6, 18 13.4, 24.2 8.4 C 30 13.2, 36 18.4, 41.8 23.6" />
      <path d="M11 20.2 C 10.6 26.6, 10.8 33, 11.2 39.4 C 20 39.8, 28 39.8, 37 39.4 C 37.4 33, 37.4 26.6, 37 20" />
      <path d="M20.6 39.4 C 20.4 35, 20.6 31.6, 20.8 28.8 C 23 28.4, 25.4 28.4, 27.4 28.8 C 27.6 32.4, 27.6 36, 27.4 39.4" />
      <path d="M31.6 12.4 L 31.6 8.6 L 35 8.8 L 35 15.4" />
    </svg>
  );
}

export function EnvelopeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M6 13 C 17.6 12, 30.6 11.6, 42.2 12.4 C 42.6 20.6, 42.4 28.6, 41.6 36.4 C 29.6 37.2, 18 37.4, 6.4 36.6 C 5.8 28.6, 5.7 20.6, 6 13 Z" />
      <path d="M6.4 13.6 C 12.6 18.8, 18.4 23.4, 24.2 26.2 C 30.4 23.2, 36.4 18.6, 41.8 13" />
    </svg>
  );
}

export function QuestionIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M24 7.6 C 34.4 7.2, 42 13, 41.6 21.4 C 41.2 29.6, 33.6 34.6, 24.6 34.4 C 22.4 34.4, 20.4 34, 18.6 33.4 L 10.4 39.6 L 12.4 31 C 8.4 28.2, 6.4 24.6, 6.6 20.8 C 7 13, 14.4 8, 24 7.6 Z" />
      <path d="M19.6 16.8 C 20.4 13.4, 27.6 12.6, 28.2 16.6 C 28.8 20, 24.2 20.6, 24 24.2" />
      <path d="M24 28.6 L 24.1 28.9" strokeWidth={2.6} />
    </svg>
  );
}

export function CloseScribble(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} viewBox="0 0 16 16" strokeWidth={1.8} {...props}>
      <path d="M3.6 3.4 C 6.6 6.6, 9.6 9.6, 12.6 12.8 M 12.4 3.2 C 9.4 6.4, 6.6 9.6, 3.4 12.6" />
    </svg>
  );
}

/** Little hand-drawn squiggle, for underlining the current page. */
export function SquiggleUnderline(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} viewBox="0 0 48 9" strokeWidth={2.4} {...props}>
      <path d="M2.4 5.4 C 4.6 2.2, 7.2 1.8, 9 4.4 C 10.8 7.2, 13.4 7.4, 15.4 4.6 C 17.4 1.8, 20 1.6, 21.9 4.3 C 23.8 7.1, 26.6 7.3, 28.5 4.5 C 30.3 1.9, 33 1.9, 34.8 4.5 C 36.6 7, 39.2 7.1, 41 4.7 C 42.4 2.9, 44 2.5, 45.6 3.4" />
    </svg>
  );
}
