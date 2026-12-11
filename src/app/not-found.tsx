import Link from "next/link";
import { site } from "@/content/site";

export default function NotFound() {
  return (
    <main className="not-found section-wrap" id="main">
      <p className="eyebrow">{site.labels.notFound}</p>
      <h1 className="display-heading">{site.labels.notFound}</h1>
      <Link className="button button-primary" href="/">
        {site.labels.backHome}
      </Link>
    </main>
  );
}
