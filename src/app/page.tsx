import Link from "next/link";
import { existsSync } from "node:fs";
import { join } from "node:path";
import {
  ArrowUp,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { HeroPortrait } from "@/components/hero-portrait";
import { MagneticLink } from "@/components/magnetic-link";
import { Reveal, RevealHeading } from "@/components/reveal";
import { RoleList } from "@/components/role-list";
import { SchoolTopics } from "@/components/school-topics";
import { Screenshot } from "@/components/screenshot";
import { TradeScene } from "@/components/trade-scene";
import { site } from "@/content/site";
import { getScreenshots } from "@/lib/screenshots";

const portraitPath = join(process.cwd(), "public", "images", "aazib.jpg");
const hasPortrait = existsSync(portraitPath);
const hasCv = existsSync(join(process.cwd(), "public", "cv.pdf"));

export default function Home() {
  const [schoolScreenshot] = getScreenshots(site.schoolos.screenshots);
  return (
    <main id="main">
      <section className="hero section-wrap">
        <div className="hero-copy">
          <p className="eyebrow hero-roles">{site.roles}</p>
          <h1 className="hero-name" aria-label={site.name}>
            {site.nameLines.map((part, index) => (
              <span
                className="hero-name-line"
                key={`${part}-${index}`}
                style={{ animationDelay: `${index * 0.12}s` }}
              >
                {part}
              </span>
            ))}
          </h1>
          <h2 className="hero-title">{site.title}</h2>
          <p className="hero-intro">{site.introduction}</p>
          <div className="hero-actions">
            <MagneticLink
              className="button button-primary"
              href="#contact"
            >
              {site.labels.startProject}
              <ArrowUpRight aria-hidden="true" size={17} />
            </MagneticLink>
            <MagneticLink className="button button-quiet" href="#skybizz">
              {site.labels.seeWork}
              <ArrowRight aria-hidden="true" size={17} />
            </MagneticLink>
          </div>
          <div className="hero-facts">
            {site.facts.map((fact) => (
              <span key={fact}>{fact}</span>
            ))}
          </div>
        </div>
        <HeroPortrait hasPortrait={hasPortrait} />
      </section>

      <section className="about-section section-wrap" id="about">
        <div className="section-heading">
          <p className="eyebrow">{site.labels.aboutLabel}</p>
          <RevealHeading lines={site.labels.aboutHeadingLines} />
        </div>
        <div className="about-content">
          <p className="about-lead">{site.about.introduction}</p>
          <div className="about-detail">
            {site.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="skybizz-section" id="skybizz">
        <div className="section-wrap skybizz-intro">
          <div className="skybizz-heading">
            <p className="eyebrow">{site.labels.skybizzLabel}</p>
            <RevealHeading lines={site.labels.skybizzHeadingLines} />
            <p className="role-label">{site.skybizz.role}</p>
          </div>
          <p className="skybizz-description">{site.skybizz.introduction}</p>
        </div>
        <TradeScene />
        <div className="section-wrap product-list">
          {site.skybizz.products.map((product) => {
            const [screenshot] = getScreenshots(product.screenshots);
            return (
              <article className="product-block" key={product.slug}>
                <div className="product-main">
                  <p className="eyebrow">{product.status}</p>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <ul className="stack-list" aria-label={site.labels.stack}>
                    {product.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="product-links">
                    <Link
                      className="text-link"
                      href={`/work/${product.slug}`}
                      aria-label={`${site.labels.readCaseStudy}: ${product.name}`}
                    >
                      {site.labels.readCaseStudy}
                      <ArrowUpRight aria-hidden="true" size={18} />
                    </Link>
                    {product.demo && (
                      <a className="text-link" href="#contact">
                        {site.labels.askDemo}
                        <ArrowUpRight aria-hidden="true" size={18} />
                      </a>
                    )}
                  </div>
                </div>
                <div className="product-role">
                  <h4 className="eyebrow">{site.labels.myRole}</h4>
                  <RoleList items={product.role} />
                </div>
                {screenshot && (
                  <div className="product-shot">
                    <Screenshot
                      alt={`${product.name} ${site.labels.screenshot}`}
                      sizes="(max-width: 680px) 92vw, 1220px"
                      src={screenshot}
                    />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <SchoolTopics>
        <div className="school-role">
          <div className="school-role-heading">
            <h3>{site.labels.myRole}</h3>
            <ul className="stack-list" aria-label={site.labels.platform}>
              {site.schoolos.platform.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <RoleList items={site.schoolos.responsibilities} numbered />
        </div>
        {schoolScreenshot && (
          <div className="school-shot">
            <Screenshot
              alt={`${site.schoolos.name} ${site.labels.screenshot}`}
              sizes="(max-width: 680px) 92vw, 1220px"
              src={schoolScreenshot}
            />
          </div>
        )}
      </SchoolTopics>

      <section className="process-section section-wrap">
        <div className="section-heading process-heading">
          <p className="eyebrow">{site.labels.processLabel}</p>
          <RevealHeading lines={site.labels.processHeadingLines} />
        </div>
        <ol className="process-list">
          {site.process.steps.map((step, index) => (
            <Reveal as="li" className="process-row" index={index} key={step.title}>
              <span className="process-index">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="services-section section-wrap">
        <div className="services-heading">
          <p className="eyebrow">{site.labels.servicesLabel}</p>
          <RevealHeading lines={site.labels.servicesHeadingLines} />
          <p className="services-introduction">{site.services.introduction}</p>
        </div>
        <div>
          <ul className="service-list">
            {site.services.items.map((service, index) => (
              <Reveal as="li" index={index} key={service}>
                <h3>{service}</h3>
              </Reveal>
            ))}
          </ul>
          <MagneticLink
            className="button button-primary services-cta"
            href="#contact"
          >
            {site.labels.startProject}
            <ArrowUpRight aria-hidden="true" size={17} />
          </MagneticLink>
        </div>
      </section>

      <section className="skills-section section-wrap">
        <div className="skills-heading">
          <p className="eyebrow">{site.labels.skillsLabel}</p>
          <RevealHeading lines={site.labels.skillsHeadingLines} />
        </div>
        <div className="skill-groups">
          {site.skills.groups.map((group, index) => (
            <Reveal className="skill-row" index={index} key={group.name}>
              <h3>{group.name}</h3>
              <p>{group.items}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="background-section section-wrap">
        <div className="background-heading">
          <p className="eyebrow">{site.labels.backgroundLabel}</p>
          <RevealHeading lines={site.labels.backgroundHeadingLines} />
        </div>
        <div className="background-content">
          <ul>
            {site.background.items.map((item, index) => (
              <Reveal as="li" index={index} key={item}>{item}</Reveal>
            ))}
          </ul>
          <p className="location-note">{site.background.location}</p>
          {hasCv && (
            <a className="text-link" href="/cv.pdf" download>
              {site.labels.downloadCv}
              <ArrowUp aria-hidden="true" size={18} />
            </a>
          )}
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="contact-copy">
          <p className="eyebrow">{site.labels.contactLabel}</p>
          <RevealHeading lines={site.labels.contactHeadingLines} />
          <p>{site.contact.introduction}</p>
          <div className="contact-links">
            <a
              className={!process.env.NEXT_PUBLIC_WEB3FORMS_KEY ? "contact-linkedin contact-linkedin-primary" : "contact-linkedin"}
              href={site.contact.linkedin}
              rel="noreferrer"
              target="_blank"
            >
              <span>{site.labels.linkedIn}</span>
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <a href={site.contact.github} rel="noreferrer" target="_blank">
              {site.labels.github}
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            {site.contact.email && (
              <a href={`mailto:${site.contact.email}`}>
                {site.contact.email}
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            )}
          </div>
        </div>
        <ContactForm />
      </section>
      <footer className="site-footer section-wrap">
        <Link aria-label={`AS, ${site.name}`} className="nav-mark" href="/">
          AS
        </Link>
        <p>{site.name}</p>
        <a
          className="back-to-top"
          href="#main"
          aria-label={site.labels.backToTop}
        >
          <ArrowUp aria-hidden="true" size={18} />
        </a>
      </footer>
    </main>
  );
}
