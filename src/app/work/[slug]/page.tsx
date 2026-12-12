import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/case-study-view";
import { site } from "@/content/site";
import { caseStudyText, pageMetadata } from "@/lib/page-metadata";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return site.caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const text = caseStudyText(slug);
  if (!text) return {};
  return pageMetadata({
    title: text.title,
    description: text.description,
    path: `/work/${slug}`,
    image: `/work/${slug}/opengraph-image`,
    imageAlt: text.imageAlt,
    type: "article",
  });
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const study = site.caseStudies.find((item) => item.slug === slug);
  if (!study) notFound();
  return <CaseStudyView study={study} />;
}
