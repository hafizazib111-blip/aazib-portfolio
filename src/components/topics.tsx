"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";

export function Topics({
  items,
  label,
}: {
  items: readonly string[];
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "start 0.2"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const next = Math.ceil(progress * items.length);
    setLit((current) => Math.max(current, next));
  });

  return (
    <div className="topics" ref={ref}>
      <ul aria-label={label}>
        {items.map((item, index) => (
          <li className={index < lit ? "is-lit" : ""} key={item}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
