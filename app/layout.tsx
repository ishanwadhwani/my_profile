import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Providers } from "@/components/layout/providers";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { profile, socials } from "@/content/profile";
import { bodyFont, displayFont, monoFont } from "@/lib/fonts";
import "./globals.css";

const title = `${profile.name} | Data Engineer and Product Builder`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.seoDescription,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: profile.site }],
  creator: profile.name,
  keywords: [
    "Ishan Wadhwani",
    "data engineer",
    "Snowflake data engineer",
    "SnowPro Core",
    "full-stack developer",
    "Next.js developer",
    "freelance web developer India",
    "Lucknow",
  ],
  alternates: { canonical: "/" },
  verification: { google: "2MaX9GtjRXWvGuoVHIoOiew7Vfydp92g65rVkKc0sfw" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: profile.name,
    title,
    description: profile.seoDescription,
  },
  twitter: { card: "summary_large_image", title, description: profile.seoDescription },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f3ee" },
    { media: "(prefers-color-scheme: dark)", color: "#141413" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.site,
  email: `mailto:${profile.email}`,
  jobTitle: "Data Engineer",
  worksFor: { "@type": "Organization", name: "Accenture" },
  address: { "@type": "PostalAddress", addressLocality: "Lucknow", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Manipal University Jaipur" },
  knowsAbout: ["Snowflake", "Data engineering", "Apache Airflow", "Terraform", "Next.js", "TypeScript", "PostgreSQL"],
  sameAs: socials.filter((s) => s.id !== "email").map((s) => s.href),
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
    >
      <body className="scanlines min-h-dvh">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Providers>
          <div className="flex min-h-dvh flex-col">
            <SiteHeader />
            <main id="main" className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </div>
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
