import Link from "next/link";
import { MagneticLink } from "@/components/magnetic";
import { Reveal, RevealHeading } from "@/components/reveal";
import { Rows } from "@/components/rows";
import { ProductCard } from "@/components/product-card";
import { Tags } from "@/components/tags";
import { site, type CaseStudy } from "@/content/site";

const { labels } = site;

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
        <p className="label">{study.label ?? labels.caseStudy}</p>
        <RevealHeading as="h1" lines={[study.name]} />
        <p className="case-summary">{study.summary.replace("-", "-\u2060")}</p>
        <dl className="case-facts">
          {study.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="label">{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      {study.product && (
        <ProductCard className="case-card" ownPage product={study.product} />
      )}
      {study.problem && (
        <section className="case-block">
          <RevealHeading lines={[labels.problem]} />
          <Reveal as="p">{study.problem}</Reveal>
        </section>
      )}
      {study.built && (
        <section className="case-block">
          <RevealHeading lines={[study.built.heading]} />
          <Reveal as="p">{study.built.text}</Reveal>
        </section>
      )}
      {study.role && (
        <section className="case-block">
          <RevealHeading lines={[labels.myRole]} />
          <Rows items={study.role} numbered />
        </section>
      )}
      {study.decisions && (
        <section className="case-block">
          <RevealHeading lines={[labels.decisions]} />
          <Rows items={study.decisions} numbered titleAs="h3" />
        </section>
      )}
      {study.sections?.map((section) => (
        <section className="case-block" key={section.heading}>
          <RevealHeading lines={[section.heading]} />
          <div>
            {section.text && (
              <Reveal as="p" className="case-text">
                {section.text}
              </Reveal>
            )}
            {section.items && <Rows items={section.items} numbered titleAs="h3" />}
            {section.tags && (
              <Tags items={section.tags.items} label={section.tags.label} />
            )}
          </div>
        </section>
      ))}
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
      {study.actions && (
        <p className="case-action case-actions">
          {study.actions.map((action, index) => {
            const text = (
              <>
                {action.label} <span aria-hidden="true">↗</span>
                <span className="visually-hidden"> ({labels.newTab})</span>
              </>
            );
            return index === 0 ? (
              <MagneticLink
                className="button"
                href={action.href}
                key={action.href}
                rel="noreferrer"
                target="_blank"
              >
                {text}
              </MagneticLink>
            ) : (
              <a
                className="underlined"
                href={action.href}
                key={action.href}
                rel="noreferrer"
                target="_blank"
              >
                {text}
              </a>
            );
          })}
        </p>
      )}
      {study.product?.website && (
        <p className="case-action">
          <a
            className="underlined"
            href={study.product.website}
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
