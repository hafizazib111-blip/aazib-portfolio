"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";
import { Accent } from "@/components/accent";

export function Reveal({
  children,
  className = "",
  as: Tag = "div",
  index = 0,
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  index?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;
    if (!("IntersectionObserver" in window)) {
      document.documentElement.classList.add("no-intersection-observer");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ "--reveal-index": index } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

export function RevealHeading({
  lines,
  className = "",
  as = "h2",
}: {
  lines: readonly string[];
  className?: string;
  as?: ElementType;
}) {
  return (
    <Reveal as={as} className={`reveal-heading ${className}`}>
      {lines.map((line, index) => (
        <span className="line-mask" key={line}>
          <span
            className="line"
            style={{ "--line-index": index } as CSSProperties}
          >
            <Accent text={line} />{" "}
          </span>
        </span>
      ))}
    </Reveal>
  );
}
