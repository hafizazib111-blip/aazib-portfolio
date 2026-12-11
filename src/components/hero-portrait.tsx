"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { site } from "@/content/site";

export function HeroPortrait({ hasPortrait }: { hasPortrait: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [12, -12]);

  return (
    <motion.div
      className="hero-portrait portrait-parallax"
      ref={ref}
      style={{ y: reducedMotion ? 0 : parallaxY }}
    >
      {hasPortrait ? (
        <Image
          alt={site.labels.portraitAlt}
          className="portrait-image"
          fill
          priority
          sizes="(max-width: 760px) 70vw, 36vw"
          src="/images/aazib.jpg"
        />
      ) : (
        <span className="portrait-initials" aria-hidden="true">
          AS
        </span>
      )}
    </motion.div>
  );
}
