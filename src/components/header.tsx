"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MagneticLink } from "@/components/magnetic";
import { site } from "@/content/site";

export function Header() {
  const home = usePathname() === "/";
  const [hidden, setHidden] = useState(false);
  const [top, setTop] = useState(true);
  const [active, setActive] = useState("");

  useEffect(() => {
    let previousY = window.scrollY;
    const update = () => {
      const currentY = window.scrollY;
      const split =
        home && window.matchMedia("(min-width: 1024px)").matches;
      const overHero = split && currentY < window.innerHeight - 80;
      setTop(currentY <= 80);
      setHidden(
        currentY > 80 &&
          (overHero || (currentY > 160 && currentY > previousY)),
      );
      previousY = currentY;
    };
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });

    const sections = site.navigation
      .map(({ href }) => document.querySelector(href))
      .filter((section): section is Element => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              second.intersectionRatio - first.intersectionRatio,
          )[0];
        if (current?.target.id) setActive(`#${current.target.id}`);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.2, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [home]);

  const current = home ? active : "";

  return (
    <header
      className={`site-header ${home && top ? "header-split" : ""} ${hidden ? "header-hidden" : ""}`}
    >
      <nav aria-label={site.labels.mainNavigation} className="nav">
        <Link className="nav-name" href="/">
          {site.shortName}
        </Link>
        <div className="nav-links">
          {site.navigation.map((item) => (
            <Link
              aria-current={current === item.href ? "location" : undefined}
              className={`draw ${current === item.href ? "is-current" : ""}`}
              href={`/${item.href}`}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <MagneticLink className="button button-small" href="/#contact">
          {site.labels.startProject}
        </MagneticLink>
      </nav>
    </header>
  );
}
