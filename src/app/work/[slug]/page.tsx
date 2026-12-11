import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/case-study-view";
import { site } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return site.caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = site.caseStudies.find((item) => item.slug === slug);
  if (!study) return {};
  return {
    title: study.name,
    description: study.summary,
    openGraph: {
      title: `${study.name} — ${site.name}`,
      description: study.summary,
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.name} — ${site.name}`,
      description: study.summary,
      images: [`/work/${study.slug}/opengraph-image`],
    },
  };
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params;
  const study = site.caseStudies.find((item) => item.slug === slug);
  if (!study) notFound();
  return <CaseStudyView study={study} />;
}
