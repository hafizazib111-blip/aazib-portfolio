"use client";

import { useEffect } from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";

export function SiteEffects() {
  const { scrollYProgress } = useScroll();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    document.documentElement.classList.add("motion-ready");
    document.documentElement.classList.toggle(
      "motion-reduced",
      Boolean(reducedMotion),
    );
    if (reducedMotion) return;

    let frame = 0;
    let lenis: { raf: (time: number) => void; destroy: () => void } | undefined;
    let active = true;

    import("lenis").then(({ default: Lenis }) => {
      if (!active) return;
      lenis = new Lenis({
        autoRaf: false,
        anchors: true,
        stopInertiaOnNavigate: true,
      });
      const tick = (time: number) => {
        lenis?.raf(time);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });

    return () => {
      active = false;
      cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, [reducedMotion]);

  return (
    <motion.div
      aria-hidden="true"
      className="scroll-progress"
      style={{ scaleX: reducedMotion ? 0 : scrollYProgress }}
    />
  );
}
