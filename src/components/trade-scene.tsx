"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { Accent } from "@/components/accent";
import { site, type SceneStage } from "@/content/site";

const { label, heading, stages } = site.skybizz.scene;

function DocumentCard({ document }: { document: SceneStage["document"] }) {
  return (
    <div className="document">
      <div className="document-top">
        <div>
          <p className="document-title">{document.title}</p>
          <p>{document.subtitle}</p>
        </div>
        <div className="document-tags">
          {document.tag && <span className="document-tag">{document.tag}</span>}
          <span>{site.labels.sample}</span>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            {document.head.map((cell) => (
              <th key={cell} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {document.rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, index) => (
                <td key={document.head[index]}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {document.total && (
        <p className="document-total">
          <span>{document.total[0]}</span>
          <strong>{document.total[1]}</strong>
        </p>
      )}
      {document.note && <p className="document-note">{document.note}</p>}
    </div>
  );
}

function SceneHeading() {
  return (
    <div className="scene-heading">
      <p className="label">{label}</p>
      <h2>
        <Accent text={heading} />
      </h2>
    </div>
  );
}

export function TradeScene() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setActive(
      Math.min(stages.length - 1, Math.floor(progress * stages.length)),
    );
  });

  return (
    <section aria-label={label} className="band scene">
      <div className="scene-static wrap">
        <SceneHeading />
        <ol>
          {stages.map((stage) => (
            <li key={stage.name}>
              <h3>{stage.name}</h3>
              <p>{stage.line}</p>
              <DocumentCard document={stage.document} />
            </li>
          ))}
        </ol>
      </div>
      <div className="scene-pinned" ref={ref}>
        <div className="scene-sticky">
          <div className="scene-frame wrap">
            <SceneHeading />
            <ol className="scene-steps">
              {stages.map((stage, index) => (
                <li
                  aria-current={index === active ? "step" : undefined}
                  className={index <= active ? "is-active" : ""}
                  key={stage.name}
                >
                  <span>{index + 1}</span> {stage.name}
                </li>
              ))}
            </ol>
            <div className="scene-stage">
              <div aria-live="polite" className="scene-copy">
                <div key={stages[active].name}>
                  <p className="scene-name">{stages[active].name}</p>
                  <p>{stages[active].line}</p>
                </div>
              </div>
              <div className="scene-cards">
                {stages.map((stage, index) => (
                  <div
                    className={index === active ? "is-active" : ""}
                    key={stage.name}
                  >
                    <DocumentCard document={stage.document} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
