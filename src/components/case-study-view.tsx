import Link from "next/link";
import { MagneticLink } from "@/components/magnetic";
import { Reveal, RevealHeading } from "@/components/reveal";
import { Rows } from "@/components/rows";
import { Phone, Shot } from "@/components/shot";
import type { WorkImage } from "@/content/images";
import { site, type CaseStudy } from "@/content/site";

const { labels } = site;
const sizes = "(max-width: 1440px) 92vw, 1312px";

function Shots({ images }: { images?: readonly WorkImage[] }) {
  return images?.map((image) => (
    <Shot caption image={image} key={image.src} sizes={sizes} />
  ));
}

export function CaseStudyView({ study }: { study: CaseStudy }) {
  const currentIndex = site.caseStudies.findIndex(
    (item) => item.slug === study.slug,
  );
  const next = site.caseStudies[(currentIndex + 1) % site.caseStudies.length];

  return (
    <main className="case wrap" id="main">
      <div className="case-header">
        <Link className="underlined" href={`/#${study.anchor}`}>
          <span aria-hidden="true">←</span> {labels.backToWork}
        </Link>
        <p className="label">{labels.caseStudy}</p>
        <RevealHeading as="h1" lines={[study.name]} />
        <p className="case-summary">{study.summary}</p>
        <dl className="case-facts">
          {study.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="label">{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Shot caption image={study.hero} priority sizes={sizes} />
      <section className="case-block">
        <RevealHeading lines={[labels.problem]} />
        <Reveal as="p">{study.problem}</Reveal>
      </section>
      <Shots images={study.afterProblem} />
      {study.built && (
        <section className="case-block">
          <RevealHeading lines={[study.built.heading]} />
          <Reveal as="p">{study.built.text}</Reveal>
        </section>
      )}
      <Shots images={study.afterBuilt} />
      <section className="case-block">
        <RevealHeading lines={[labels.myRole]} />
        <Rows items={study.role} numbered />
      </section>
      <Shots images={study.afterRole} />
      <section className="case-block">
        <RevealHeading lines={[labels.decisions]} />
        <Rows items={study.decisions} numbered titleAs="h3" />
      </section>
      <Shots images={study.afterDecisions} />
      {study.phones && (
        <section className="case-phones">
          <RevealHeading lines={[study.phones.line]} />
          <div>
            {study.phones.images.map((image, index) => (
              <Phone image={image} index={index} key={image.src} />
            ))}
          </div>
        </section>
      )}
      {study.standing && (
        <section className="case-block">
          <RevealHeading lines={[labels.standing]} />
          <Reveal as="p">{study.standing}</Reveal>
        </section>
      )}
      {study.demo && (
        <p className="case-action">
          <MagneticLink className="button" href="/#contact">
            {labels.askDemo}
          </MagneticLink>
        </p>
      )}
      {study.website && (
        <p className="case-action">
          <a
            className="underlined"
            href={study.website}
            rel="noreferrer"
            target="_blank"
          >
            {labels.visitSchool} <span aria-hidden="true">↗</span>
            <span className="visually-hidden"> ({labels.newTab})</span>
          </a>
        </p>
      )}
      <section className="next-study">
        <h2 className="label">{labels.nextStudy}</h2>
        <Link href={`/work/${next.slug}`}>
          <span className="draw">{next.name}</span>
          <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}
