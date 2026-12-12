import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { site } from "@/content/site";
import { shareImageSize } from "@/lib/page-metadata";

export const alt = `${site.labels.caseStudy} by ${site.name}`;
export const size = shareImageSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return site.caseStudies.map(({ slug }) => ({ slug }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = site.caseStudies.find((item) => item.slug === slug);
  if (!study) notFound();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#F4F1EA",
          color: "#16201A",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ color: "#4A544D", fontSize: 24 }}>{site.roles}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 68, fontWeight: 700 }}>{study.name}</div>
          <div style={{ color: "#4A544D", fontSize: 28 }}>{study.summary}</div>
        </div>
        <div style={{ color: "#4D6B3C", fontSize: 25 }}>{site.name}</div>
      </div>
    ),
    size,
  );
}
