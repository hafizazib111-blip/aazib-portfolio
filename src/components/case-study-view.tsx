import Link from "next/link";
import { ArrowDownRight, ArrowLeft, ArrowUpRight } from "lucide-react";
import { site, type CaseStudy } from "@/content/site";
import { Reveal, RevealHeading } from "@/components/reveal";
import { RoleList } from "@/components/role-list";
import { Screenshot } from "@/components/screenshot";
import { getScreenshots } from "@/lib/screenshots";

export function CaseStudyView({ study }: { study: CaseStudy }) {
  const currentIndex = site.caseStudies.findIndex(
    (item) => item.slug === study.slug,
  );
  const screenshots = getScreenshots(study.screenshots);
  const nextStudy = site.caseStudies[(currentIndex + 1) % site.caseStudies.length];

  return (
    <main id="main">
      <section className="case-hero section-wrap">
        <Link className="back-link" href="/#skybizz">
          <ArrowLeft aria-hidden="true" size={16} />
          {site.labels.backToWork}
        </Link>
        <p className="eyebrow">{site.labels.caseStudy}</p>
        <RevealHeading as="h1" className="display-heading" lines={[study.name]} />
        <p className="case-summary">{study.summary}</p>
        <div className="case-facts">
          {study.facts.map((fact) => (
            <div key={fact.label}>
              <span className="eyebrow">{fact.label}</span>
              <p>{fact.value}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="case-body section-wrap">
        <Reveal className="case-block">
          <RevealHeading lines={[site.labels.problem]} />
          <p>{study.problem}</p>
        </Reveal>
        {study.built && (
          <Reveal className="case-block">
            <RevealHeading lines={[study.built.heading]} />
            <p>{study.built.text}</p>
          </Reveal>
        )}
        <div className="case-block">
          <RevealHeading lines={[site.labels.myRole]} />
          <RoleList
            items={study.role}
            numbered={study.slug === "schoolos-ai"}
          />
        </div>
        <div className="decision-section">
          <Reveal>
            <RevealHeading lines={[site.labels.decisions]} />
          </Reveal>
          <div className="decision-list">
            {study.decisions.map((decision, index) => (
              <Reveal
                className="decision-row"
                index={index}
                key={decision.title}
              >
                <span className="decision-index">0{index + 1}</span>
                <RevealHeading as="h3" lines={[decision.title]} />
                <p>{decision.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
        {study.standing && (
          <Reveal className="case-block case-standing">
            <RevealHeading lines={[site.labels.standing]} />
            <p>{study.standing}</p>
          </Reveal>
        )}
        {screenshots.length > 0 && (
          <div className="case-screenshots">
            <RevealHeading lines={[site.labels.screenshots]} />
            {screenshots.map((src, index) => (
              <Screenshot
                alt={`${study.name} ${site.labels.screenshot} ${index + 1}`}
                key={src}
                sizes="(max-width: 680px) 92vw, 1220px"
                src={src}
              />
            ))}
          </div>
        )}
        {study.demo && (
          <Link className="button button-primary case-demo" href="/#contact">
            {site.labels.askDemo}
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
        )}
        {study.website && (
          <a
            className="text-link case-external"
            href={study.website}
            rel="noreferrer"
            target="_blank"
          >
            {site.labels.visitSchool}
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        )}
      </section>
      <section className="next-study section-wrap">
        <p className="eyebrow">{site.labels.nextStudy}</p>
        <Link href={`/work/${nextStudy.slug}`}>
          <span>{nextStudy.name}</span>
          <ArrowDownRight aria-hidden="true" size={28} />
        </Link>
      </section>
    </main>
  );
}
