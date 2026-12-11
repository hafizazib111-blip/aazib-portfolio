"use client";

import Link from "next/link";
import { useRef, type ReactNode, type PointerEvent } from "react";

export function MagneticLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  function move(event: PointerEvent<HTMLAnchorElement>) {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left - bounds.width / 2) * 0.12;
    const y = (event.clientY - bounds.top - bounds.height / 2) * 0.12;
    if (ref.current) {
      ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }
  }

  function reset() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <Link
      className={className}
      href={href}
      onPointerLeave={reset}
      onPointerMove={move}
      ref={ref}
    >
      {children}
    </Link>
  );
}
