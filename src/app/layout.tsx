import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import { Header } from "@/components/header";
import { SiteEffects } from "@/components/site-effects";
import { site } from "@/content/site";
import "./globals.css";

const headingFont = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});
const bodyFont = Geist({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
  title: {
    default: `${site.name} — ${site.roles}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.roles}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.roles}`,
    description: site.description,
    images: ["/opengraph-image"],
  },
  icons: { icon: "/icon.svg" },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.roles,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lahore",
    addressCountry: "Pakistan",
  },
  sameAs: [site.contact.linkedin, site.contact.github, site.schoolos.website],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          {site.labels.skipToContent}
        </a>
        <SiteEffects />
        <Header />
        {children}
        <script
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
          id="person-schema"
          type="application/ld+json"
        />
      </body>
    </html>
  );
}
