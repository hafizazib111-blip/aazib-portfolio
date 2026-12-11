import { MagneticLink } from "@/components/magnetic";
import { site } from "@/content/site";

export default function NotFound() {
  return (
    <main className="not-found wrap" id="main">
      <h1>{site.labels.notFound}</h1>
      <MagneticLink className="button" href="/">
        {site.labels.backHome}
      </MagneticLink>
    </main>
  );
}
