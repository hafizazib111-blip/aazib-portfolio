"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, type ReactNode } from "react";
import { RevealHeading } from "@/components/reveal";
import { site } from "@/content/site";

function Topic({
  label,
  index,
  progress,
  reducedMotion,
}: {
  label: string;
  index: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const start = index / site.labels.schoolSubjects.length;
  const end = (index + 1) / site.labels.schoolSubjects.length;
  const color = useTransform(progress, [start, end], ["#666F7C", "#F3F5F7"]);
  return (
    <motion.li
      style={{
        color: reducedMotion ? "#F3F5F7" : color,
      }}
    >
      {label}
    </motion.li>
  );
}

export function SchoolTopics({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);
  const reducedMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.6"],
  });

  return (
    <section className="school-section section-wrap" id="schoolos">
      <ul
        className="school-topics"
        aria-label={site.schoolos.name}
        ref={ref}
      >
        {site.labels.schoolSubjects.map((subject, index) => (
          <Topic
            index={index}
            key={subject}
            label={subject}
            progress={scrollYProgress}
            reducedMotion={reducedMotion}
          />
        ))}
      </ul>
      <div className="school-copy">
        <p className="eyebrow">{site.labels.schoolLabel}</p>
        <RevealHeading lines={site.labels.schoolHeadingLines} />
        <p className="role-label">{site.schoolos.role}</p>
        <p className="school-description">{site.schoolos.introduction}</p>
        <div className="school-links">
          <Link className="text-link" href="/work/schoolos-ai">
            {site.labels.readCaseStudy}
            <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
          <a
            className="text-link"
            href={site.schoolos.website}
            rel="noreferrer"
            target="_blank"
          >
            {site.labels.visitSchool}
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </div>
      </div>
      {children}
    </section>
  );
}
