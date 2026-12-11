"use client";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

function StageDocument({
  progress,
  index,
  title,
}: {
  progress: MotionValue<number>;
  index: number;
  title: string;
}) {
  const enter = index * 0.25;
  const leave = enter + 0.25;
  const fade = 0.04;
  const opacity = useTransform(
    progress,
    index === 0
      ? [leave - fade, leave + fade]
      : index === 3
        ? [enter - fade, enter + fade]
        : [enter - fade, enter + fade, leave - fade, leave + fade],
    index === 0 ? [1, 0] : index === 3 ? [0, 1] : [0, 1, 1, 0],
  );
  const y = useTransform(
    progress,
    index === 0 ? [0, 1] : [enter - fade, enter + fade],
    index === 0 ? [0, 0] : [35, 0],
  );

  return (
    <motion.div
      aria-hidden="true"
      className={`document-sheet document-sheet-${index}`}
      style={{ opacity, y }}
    >
      <div className="document-header">
        <span className="document-symbol" />
        <span>{title}</span>
        <span className="document-header-rule" />
      </div>
      <svg className="document-drawing" viewBox={index === 3 ? "40 90 560 120" : "0 0 640 300"}>
        {index === 0 && (
          <g className="document-receipt">
            <path d="M56 70h528M56 116h528M56 162h528M56 208h528" />
            <path d="M56 70v138M584 70v138" />
            <path d="M82 92h132M244 92h96M370 92h114" />
            <path d="M82 138h156M270 138h92M394 138h162" />
            <path d="M82 184h102M218 184h174M426 184h130" />
          </g>
        )}
        {index === 1 && (
          <g className="document-shelves">
            <path d="M52 93h536M52 164h536M52 235h536" />
            <path d="M80 48v45M194 62v31M316 42v51M452 56v37" />
            <path d="M106 119v45M228 132v32M352 111v53M490 126v38" />
            <path d="M74 186v49M168 196v39M291 178v57M418 190v45M532 184v51" />
          </g>
        )}
        {index === 2 && (
          <g className="document-invoice">
            <path d="M55 76h530M55 129h530M55 182h530M55 235h530" />
            <path d="M55 76v159M585 76v159" />
            <path d="M82 99h190M82 152h150M82 205h204" />
            <path d="M360 99h84M360 152h117M360 205h164" />
          </g>
        )}
        {index === 3 && (
          <g className="document-ledger">
            <path d="M56 108h528M56 192h528" />
            <path d="M88 150h104M238 150h110M394 150h156" />
          </g>
        )}
      </svg>
    </motion.div>
  );
}

export function TradeScene() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(0);
  const [trackDimensions, setTrackDimensions] = useState({
    width: 0,
    documentWidth: 0,
  });
  const reducedMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const lineProgress = useTransform(scrollYProgress, [0, 0.85], [0, 1]);
  const staticLineProgress = useTransform(scrollYProgress, [0, 1], [1, 1]);
  const documentX = useTransform(
    scrollYProgress,
    [0, 0.85],
    [0, Math.max(0, trackDimensions.width - trackDimensions.documentWidth)],
  );

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const nextStage = Math.min(3, Math.floor(progress / 0.25));
    setActiveStage((current) => (current === nextStage ? current : nextStage));
  });

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => {
      setTrackDimensions({
        width: entry.contentRect.width,
        documentWidth:
          node.querySelector(".document-stack")?.getBoundingClientRect().width ??
          0,
      });
    });
    observer.observe(node);
    const document = node.querySelector(".document-stack");
    if (document) observer.observe(document);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-label={site.labels.inventoryWorkflow}
      className={`trade-scene ${reducedMotion ? "trade-reduced" : ""}`}
      ref={section}
    >
      <div className="trade-fallback section-wrap">
        <h3>{site.labels.tradeHeading}</h3>
        <ol>
          {site.skybizz.stages.map((stage, index) => (
            <li key={stage}>
              <span>{stage}</span>
              <p>{site.labels.stageDescriptions[index]}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="trade-cinematic">
        <div className="trade-sticky">
          <div className="trade-heading">
            <p className="eyebrow">{site.labels.skybizzErp}</p>
            <h3>{site.labels.tradeHeading}</h3>
          </div>
          <div className="trade-copy" aria-live="polite">
            <p className="trade-stage-name">
              {site.skybizz.stages[activeStage]}
            </p>
            <p className="trade-stage-description">
              {site.labels.stageDescriptions[activeStage]}
            </p>
          </div>
          <div className="trade-experience">
            <div className="document-track" ref={track}>
              <svg
                aria-hidden="true"
                className="trade-line"
                preserveAspectRatio="none"
                style={{
                  left: `${trackDimensions.documentWidth / 2}px`,
                  width: `${Math.max(0, trackDimensions.width - trackDimensions.documentWidth)}px`,
                }}
                viewBox="0 0 1000 2"
              >
                <path className="trade-line-base" d="M0 1H1000" />
                <motion.path
                  className="trade-line-active"
                  d="M0 1H1000"
                  style={{
                    pathLength: reducedMotion ? staticLineProgress : lineProgress,
                  }}
                />
              </svg>
              <motion.div
                aria-label={site.labels.productHeader}
                className="document-stack"
                role="img"
                style={{ x: reducedMotion ? 0 : documentX, y: "-50%" }}
              >
                {site.skybizz.stages.map((stage, index) => (
                  <StageDocument
                    index={index}
                    key={stage}
                    progress={scrollYProgress}
                    title={
                      [
                        site.labels.receiptHeading,
                        stage,
                        site.labels.invoiceHeading,
                        site.labels.ledgerHeading,
                      ][index]
                    }
                  />
                ))}
              </motion.div>
            </div>
            <div className="trade-labels" aria-label={site.labels.inventoryWorkflow}>
              {site.skybizz.stages.map((stage, index) => {
                const travel =
                  trackDimensions.width - trackDimensions.documentWidth;
                const labelPosition =
                  trackDimensions.documentWidth / 2 +
                  Math.max(0, travel) *
                    (index / (site.skybizz.stages.length - 1));
                return (
                  <span
                    className={`trade-label ${index === activeStage ? "is-active" : ""}`}
                    key={stage}
                    style={{ left: `${labelPosition}px` }}
                  >
                    {stage}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
