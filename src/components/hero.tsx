import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import { Accent } from "@/components/accent";
import { MagneticLink } from "@/components/magnetic";
import { site } from "@/content/site";

const hasPortrait = existsSync(
  join(process.cwd(), "public", "images", "aazib.jpg"),
);

function MarqueeItems() {
  return site.hero.marquee.map((item) => (
    <span key={item}>
      {item}
      <i>·</i>
    </span>
  ));
}

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <div className="hero-main">
          <p className="label hero-label">{site.hero.label}</p>
          <h1 className="hero-name">{site.name}</h1>
          <h2 className="hero-headline">
            {site.hero.headline.map((line) => (
              <span className="line-mask" key={line}>
                <span className="line">
                  <Accent text={line} />{" "}
                </span>
              </span>
            ))}
          </h2>
          <p className="hero-introduction">{site.hero.introduction}</p>
          <div className="hero-actions">
            <MagneticLink className="button" href="#contact">
              {site.labels.startProject}
            </MagneticLink>
            <a className="underlined" href="#schoolos">
              {site.labels.seeWork} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <dl className="hero-stats">
          {site.hero.stats.map((stat) => (
            <div key={stat.value}>
              <dt>{stat.label.replace("-", "-\u2060")}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="hero-panel">
        <div className="hero-photo">
          {hasPortrait && (
            <Image
              alt={site.labels.portraitAlt}
              fill
              priority
              sizes="(max-width: 680px) 125vw, 1000px"
              src="/images/aazib.jpg"
            />
          )}
          <span className="hero-location">{site.hero.location}</span>
        </div>
        <div className="marquee">
          <p className="visually-hidden">{site.hero.marquee.join(", ")}</p>
          <div aria-hidden="true" className="marquee-track">
            <div>
              <MarqueeItems />
            </div>
            <div>
              <MarqueeItems />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
