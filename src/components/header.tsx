"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

export function Header() {
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    let previousY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      setHidden(currentY > 160 && currentY > previousY);
      previousY = currentY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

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
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header className={`site-header ${hidden ? "header-hidden" : ""}`}>
      <nav aria-label={site.labels.mainNavigation} className="nav-shell">
        <Link aria-label={`AS, ${site.name}`} className="nav-mark" href="/">
          AS
        </Link>
        <div className="nav-links">
          {site.navigation.map((item) => (
            <Link
              aria-current={active === item.href ? "location" : undefined}
              className={active === item.href ? "nav-link active" : "nav-link"}
              href={`/${item.href}`}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <Link className="button button-primary nav-cta" href="/#contact">
          {site.labels.startProject}
          <ArrowUpRight aria-hidden="true" size={16} />
        </Link>
      </nav>
    </header>
  );
}
