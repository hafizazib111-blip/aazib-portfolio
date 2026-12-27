import type { Metadata } from "next";
import { site } from "@/content/site";
import { absoluteUrl } from "@/lib/site-url";

export const shareImageSize = { width: 1200, height: 630 };

type PageMetadata = {
  title: string;
  description: string;
  path: string;
  image: string;
  imageAlt: string;
  type: "website" | "article";
};

export function pageMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  type,
}: PageMetadata): Metadata {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      siteName: site.name,
      locale: "en_US",
      title,
      description,
      images: [{ url: imageUrl, ...shareImageSize, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: imageUrl, alt: imageAlt }],
    },
  };
}

export function caseStudyText(slug: string) {
  const study = site.caseStudies.find((item) => item.slug === slug);
  if (!study) return undefined;
  const role = study.facts.find((fact) => fact.label === "Role")?.value;
  return {
    study,
    title: `${study.metaTitle ?? `${study.name} case study`} — ${site.name}`,
    description:
      study.metaDescription ??
      `${study.summary} A case study by ${site.name}${role ? `, ${role}` : ""}.`,
    imageAlt: `${study.name} case study by ${site.name}: ${study.summary}`,
  };
}
