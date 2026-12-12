import { Cloud, GraduationCap, Monitor } from "lucide-react";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Accent } from "@/components/accent";
import { Reveal } from "@/components/reveal";
import { site, type Product } from "@/content/site";

const { labels } = site;

const icons = { school: GraduationCap, desktop: Monitor, cloud: Cloud };

function List({
  items,
  className,
}: {
  items: readonly string[];
  className: string;
}) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Bar({ product, ownPage }: { product: Product; ownPage: boolean }) {
  let link: ReactNode;
  let note: string = product.note;
  let arrow = "→";

  if (product.website) {
    const host = new URL(product.website).hostname.replace(/^www\./, "");
    arrow = "↗";
    link = (
      <a
        className="pcard-link"
        href={product.website}
        rel="noreferrer"
        target="_blank"
      >
        {labels.visitSite.replace("{host}", host)}
        <span className="visually-hidden">
          {" "}
          ({product.name}, {labels.newTab})
        </span>
      </a>
    );
  } else if (ownPage) {
    note = "";
    link = (
      <Link className="pcard-link" href="/#contact">
        {labels.askDemo}
        <span className="visually-hidden">: {product.name}</span>
      </Link>
    );
  } else {
    link = (
      <Link className="pcard-link" href={`/work/${product.slug}`}>
        {labels.readCaseStudy}
        <span className="visually-hidden">: {product.name}</span>
      </Link>
    );
  }

  return (
    <div className="pcard-bar">
      {link}
      <span aria-hidden="true" className="pcard-bar-end">
        {note && <em>{note}</em>}
        <span className="pcard-arrow">{arrow}</span>
      </span>
    </div>
  );
}

export function ProductCard({
  product,
  ownPage = false,
  className = "",
}: {
  product: Product;
  ownPage?: boolean;
  className?: string;
}) {
  const Icon = icons[product.icon];

  return (
    <Reveal className={`pcard ${className}`}>
      <div className="pcard-cols">
        <div className="pcard-main">
          <div className="pcard-head">
            <Icon
              aria-hidden="true"
              className="pcard-icon"
              color="#4d6b3c"
              strokeWidth={1.6}
            />
            <div>
              <p className="pcard-label">{product.label}</p>
              <p className="pcard-name">
                <Accent text={product.title} />
              </p>
            </div>
          </div>
          <p className="pcard-meta">{product.meta}</p>
          <p className="pcard-tagline">{product.tagline}</p>
          <ol className="pcard-facts">
            {product.facts.map((fact, index) => (
              <li key={fact} style={{ "--i": index } as CSSProperties}>
                <span aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {fact}
              </li>
            ))}
          </ol>
        </div>
        <div className="pcard-build pcard-late">
          <p className="pcard-heading">{labels.myRole}</p>
          <List className="pcard-bullets" items={product.role} />
          <p className="pcard-heading">{labels.howBuilt}</p>
          <List className="pcard-chips" items={product.tech} />
          <List className="pcard-bullets" items={product.build} />
        </div>
        <div className="pcard-modules pcard-late">
          <p className="pcard-heading">{labels.modules}</p>
          <List className="pcard-module-list" items={product.modules} />
        </div>
      </div>
      <Bar ownPage={ownPage} product={product} />
    </Reveal>
  );
}
