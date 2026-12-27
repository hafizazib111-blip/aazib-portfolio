import type { Metadata } from "next";
import Link from "next/link";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { ContactForm } from "@/components/contact-form";
import { Hero } from "@/components/hero";
import { MagneticLink } from "@/components/magnetic";
import { Reveal, RevealHeading } from "@/components/reveal";
import { Rows } from "@/components/rows";
import { ProductCard } from "@/components/product-card";
import { Tags } from "@/components/tags";
import { Topics } from "@/components/topics";
import { TradeScene } from "@/components/trade-scene";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/page-metadata";
import { absoluteUrl, siteUrl } from "@/lib/site-url";

const hasCv = existsSync(join(process.cwd(), "public", "cv.pdf"));
const { labels } = site;

export const metadata: Metadata = pageMetadata({
  title: `${site.name} — ${site.roles}`,
  description: site.description,
  path: "/",
  image: "/opengraph-image",
  imageAlt: site.shareCard.alt,
  type: "website",
});

const personId = `${siteUrl}/#person`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: site.name,
      jobTitle: site.hero.label,
      email: site.contact.email,
      url: siteUrl,
      image: absoluteUrl("/images/aazib.jpg"),
      sameAs: [site.contact.linkedin, site.contact.github],
      worksFor: [
        {
          "@type": "Organization",
          name: site.schoolos.name,
          url: site.schoolos.website,
        },
        {
          "@type": "Organization",
          name: site.skybizz.name,
          url: site.skybizz.website,
        },
      ],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "University of Management and Technology",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lahore",
        addressCountry: "Pakistan",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: site.name,
      url: siteUrl,
      inLanguage: "en",
      author: { "@id": personId },
    },
  ],
};

function splitLead(item: string) {
  const index = item.indexOf(",");
  return [item.slice(0, index), item.slice(index)];
}

export default function Home() {
  return (
    <main id="main">
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
        type="application/ld+json"
      />
      <Hero />

      <section className="section wrap about" id="about">
        <p className="label">{site.about.label}</p>
        <div>
          <RevealHeading lines={site.about.heading} />
          <Reveal as="p" className="about-lead">
            {site.about.lead}
          </Reveal>
          <div className="about-paragraphs">
            {site.about.paragraphs.map((paragraph, index) => (
              <Reveal as="p" index={index} key={paragraph}>
                {paragraph}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap school" id="schoolos">
        <div className="school-columns">
          <Topics items={site.schoolos.topics} label={site.schoolos.name} />
          <div className="school-copy">
            <p className="label">{site.schoolos.label}</p>
            <RevealHeading lines={site.schoolos.heading} />
            <p className="school-introduction">{site.schoolos.introduction}</p>
            <div className="links">
              <Link
                aria-label={`${labels.readCaseStudy}: ${site.schoolos.name}`}
                className="underlined"
                href="/work/schoolos-ai"
              >
                {labels.readCaseStudy}
              </Link>
              <a
                className="underlined"
                href={site.schoolos.website}
                rel="noreferrer"
                target="_blank"
              >
                {labels.visitSchool} <span aria-hidden="true">↗</span>
                <span className="visually-hidden"> ({labels.newTab})</span>
              </a>
            </div>
            <h3 className="label">{labels.myRole}</h3>
            <Rows items={site.schoolos.role} numbered />
            <Tags items={site.schoolos.platform} label={labels.platform} />
          </div>
        </div>
        <ProductCard className="school-card" product={site.schoolos.product} />
      </section>

      <section id="skybizz">
        <div className="section wrap sky">
          <div className="sky-heading">
            <div>
              <p className="label">{site.skybizz.label}</p>
              <RevealHeading lines={site.skybizz.heading} />
            </div>
            <div>
              <p>{site.skybizz.introduction}</p>
              <p className="links">
                <Link
                  aria-label={`${labels.readCaseStudy}: ${site.skybizz.name}`}
                  className="underlined"
                  href={`/work/${site.skybizz.slug}`}
                >
                  {labels.readCaseStudy}
                </Link>
                <a
                  className="underlined"
                  href={site.skybizz.website}
                  rel="noreferrer"
                  target="_blank"
                >
                  {labels.visitSkybizz} <span aria-hidden="true">↗</span>
                  <span className="visually-hidden"> ({labels.newTab})</span>
                </a>
              </p>
            </div>
          </div>
          <div className="sky-cards">
            {site.skybizz.products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
          <p className="sky-demo">
            <a className="underlined" href="#contact">
              {labels.askDemo}
            </a>
          </p>
        </div>
        <TradeScene />
      </section>

      <div className="raised">
        <section className="section wrap split">
          <div>
            <p className="label">{site.process.label}</p>
            <RevealHeading lines={site.process.heading} />
          </div>
          <Rows
            className="rows-large"
            items={site.process.steps}
            numbered
            titleAs="h3"
          />
        </section>
      </div>

      <section className="section wrap split">
        <div>
          <p className="label">{site.services.label}</p>
          <RevealHeading lines={site.services.heading} />
          <p className="services-introduction">{site.services.introduction}</p>
          <MagneticLink className="button" href="#contact">
            {labels.startProject}
          </MagneticLink>
        </div>
        <ol className="rows rows-numbered services">
          {site.services.items.map((service, index) => (
            <Reveal as="li" className="row" index={index} key={service}>
              <span aria-hidden="true" className="row-number">
                {index + 1}
              </span>
              <h3>{service}</h3>
            </Reveal>
          ))}
        </ol>
      </section>

      <div className="wrap ruled">
        <div className="section facts">
          <section>
            <RevealHeading lines={site.skills.heading} />
            <dl className="rows">
              {site.skills.groups.map((group, index) => (
                <Reveal className="row" index={index} key={group.name}>
                  <dt>{group.name}</dt>
                  <dd>{group.items}</dd>
                </Reveal>
              ))}
            </dl>
          </section>
          <section>
            <RevealHeading lines={site.background.heading} />
            <ul className="rows">
              {site.background.items.map((item, index) => {
                const [lead, rest] = splitLead(item);
                return (
                  <Reveal as="li" className="row" index={index} key={item}>
                    <strong>{lead}</strong>
                    <span className="row-detail">{rest}</span>
                  </Reveal>
                );
              })}
              <Reveal
                as="li"
                className="row"
                index={site.background.items.length}
              >
                {site.background.location}
              </Reveal>
            </ul>
          </section>
        </div>
      </div>

      <div className="wrap ruled">
        <section className="section contact" id="contact">
          <div>
            <p className="label">{site.contact.label}</p>
            <RevealHeading lines={site.contact.heading} />
            <p className="contact-introduction">{site.contact.introduction}</p>
            <ul className="contact-links">
              <li>
                <a href={`mailto:${site.contact.email}`}>
                  <span className="draw">{site.contact.email}</span>
                  <span aria-hidden="true">→</span>
                </a>
              </li>
              <li>
                <a
                  href={site.contact.linkedin}
                  rel="noreferrer"
                  target="_blank"
                >
                  <span>
                    <span className="draw">{labels.linkedIn}</span>
                    <span className="visually-hidden"> ({labels.newTab})</span>
                  </span>
                  <span aria-hidden="true">↗</span>
                </a>
              </li>
              {hasCv && (
                <li>
                  <a download href="/cv.pdf">
                    <span className="draw">{labels.downloadCv}</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
          <ContactForm />
        </section>
      </div>
    </main>
  );
}
