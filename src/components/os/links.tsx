"use client";

import Link from "next/link";
import { useLayoutEffect, type ReactNode } from "react";
import { apps, type AppId } from "./apps";
import { aimWindowAt, finishClosing, startClosing } from "./motion";

/** Link to an app's page. `from` is the page we're on, or undefined on the home page. */
export function AppLink({
  id,
  from,
  className,
  children,
}: {
  id: AppId;
  from?: AppId;
  className?: string;
  children: ReactNode;
}) {
  const order = (x: AppId) => apps.findIndex((a) => a.id === x);
  const type = !from ? "open" : order(id) > order(from) ? "next" : "prev";

  return (
    <Link
      href={`/${id}`}
      data-app={id}
      aria-current={id === from ? "page" : undefined}
      transitionTypes={id === from ? undefined : [type]}
      onClick={(e) => {
        if (!from) aimWindowAt(e.currentTarget.querySelector("svg") ?? e.currentTarget);
      }}
      className={className}
    >
      {children}
    </Link>
  );
}

/** Link home that shrinks the window back into its icon. */
export function CloseLink({
  id,
  label,
  className,
  children,
}: {
  id: AppId;
  label?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href="/"
      aria-label={label}
      transitionTypes={["close"]}
      onClick={() => startClosing(id)}
      className={className}
    >
      {children}
    </Link>
  );
}

/** Rendered on the home page: aims a closing window at its icon. */
export function CloseTarget() {
  useLayoutEffect(finishClosing);
  return null;
}
