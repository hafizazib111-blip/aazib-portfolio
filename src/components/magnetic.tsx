"use client";

import Link from "next/link";
import type { ComponentProps, PointerEvent } from "react";

function move(event: PointerEvent<HTMLElement>) {
  if (
    !window.matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)",
    ).matches
  ) {
    return;
  }
  const node = event.currentTarget;
  const bounds = node.getBoundingClientRect();
  const x = (event.clientX - bounds.left - bounds.width / 2) * 0.12;
  const y = (event.clientY - bounds.top - bounds.height / 2) * 0.12;
  node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
}

function reset(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.transform = "";
}

export function MagneticLink(props: ComponentProps<typeof Link>) {
  return <Link {...props} onPointerLeave={reset} onPointerMove={move} />;
}

export function MagneticButton(props: ComponentProps<"button">) {
  return <button {...props} onPointerLeave={reset} onPointerMove={move} />;
}
