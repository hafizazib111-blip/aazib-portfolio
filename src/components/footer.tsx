import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="band footer">
      <div className="wrap">
        <p className="footer-name">{site.shortName}</p>
        <p>{site.footer}</p>
        <a className="draw" href="#main">
          {site.labels.backToTop} <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
