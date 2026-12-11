import Link from "next/link";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { ContactForm } from "@/components/contact-form";
import { Hero } from "@/components/hero";
import { MagneticLink } from "@/components/magnetic";
import { Reveal, RevealHeading } from "@/components/reveal";
import { Rows } from "@/components/rows";
import { Shot } from "@/components/shot";
import { Tags } from "@/components/tags";
import { Topics } from "@/components/topics";
import { TradeScene } from "@/components/trade-scene";
import { site } from "@/content/site";

const hasCv = existsSync(join(process.cwd(), "public", "cv.pdf"));
const { labels } = site;

function splitLead(item: string) {
  const index = item.indexOf(",");
  return [item.slice(0, index), item.slice(index)];
}

export default function Home() {
  return (
    <main id="main">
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
        <div className="school-shots">
          <Shot
            image={site.schoolos.images[0]}
            sizes="(max-width: 1440px) 92vw, 1312px"
          />
          <Shot
            className="shot-overlap"
            image={site.schoolos.images[1]}
            sizes="(max-width: 680px) 92vw, 560px"
          />
        </div>
      </section>

      <section id="skybizz">
        <div className="section wrap sky">
          <div className="sky-heading">
            <div>
              <p className="label">{site.skybizz.label}</p>
              <RevealHeading lines={site.skybizz.heading} />
            </div>
            <p>{site.skybizz.introduction}</p>
          </div>
          <div className="products">
            {site.skybizz.products.map((product) => (
              <article className="product" key={product.slug}>
                <div className="product-meta">
                  <p className="label">{product.label}</p>
                  <p>{product.note}</p>
                </div>
                <h3>{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <Shot
                  className="shot-cover"
                  image={product.image}
                  sizes="(max-width: 900px) 92vw, 600px"
                />
                <div className="product-role">
                  <h4 className="label">{labels.myRole}</h4>
                  <Rows items={product.role} />
                </div>
                <Tags items={product.stack} label={labels.stack} />
                <div className="links">
                  <Link
                    aria-label={`${labels.readCaseStudy}: ${product.name}`}
                    className="underlined"
                    href={`/work/${product.slug}`}
                  >
                    {labels.readCaseStudy}
                  </Link>
                  {product.demo && (
                    <a className="underlined" href="#contact">
                      {labels.askDemo}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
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
                    {rest}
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
