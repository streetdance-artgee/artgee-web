import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Analytics from "@/components/Analytics";
import { site, basePath } from "@/data/site";
import { awards } from "@/data/awards";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} (ARTGEE) | 대구 스트릿댄스·AI 융복합 퍼포먼스 기획사`,
    template: `%s | ${site.name} (ARTGEE)`,
  },
  description: site.description,
  keywords: [...site.keywords],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: site.url,
    siteName: `${site.name} (ARTGEE)`,
    title: `${site.name} (ARTGEE)`,
    description: site.description,
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "아트지 협동조합 대표 이미지" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} (ARTGEE)`,
    description: site.description,
    images: ["/images/og.jpg"],
  },
  robots: { index: true, follow: true },
  verification: {
    google: site.analytics.googleSiteVerification || undefined,
    other: site.analytics.naverSiteVerification
      ? { "naver-site-verification": site.analytics.naverSiteVerification }
      : undefined,
  },
};

const organization = {
  "@context": "https://schema.org",
  "@type": ["Organization", "PerformingGroup"],
  "@id": `${site.url}/#organization`,
  name: site.name,
  alternateName: [site.nameEn, site.brand, site.shortName],
  url: site.url,
  logo: `${site.url}/images/logo.png`,
  slogan: site.slogan,
  description: site.definition,
  foundingDate: String(site.foundingYear),
  foundingLocation: { "@type": "Place", name: "대구광역시" },
  email: site.email,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "달구벌대로 2109-21 4층",
    addressLocality: "중구",
    addressRegion: "대구광역시",
    addressCountry: "KR",
  },
  areaServed: ["대한민국", "해외"],
  genre: ["스트릿댄스", "AI 융복합 퍼포먼스", "다원예술"],
  award: awards.map((a) => `${a.year} ${a.title} ${a.result}`),
  sameAs: [site.social.youtube, site.social.instagram, site.social.blog].filter(Boolean),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const logoVar = { "--logo": `url(${basePath}/images/logo.png)` } as CSSProperties;
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        {/* App Router의 루트 레이아웃이라 모든 페이지에 적용된다. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&display=swap" />
      </head>
      <body style={logoVar}>
        <Header />
        <main>{children}</main>
        <Footer />
        <JsonLd data={organization} />
        <Analytics />
        {/* 스크롤하면 떠오르는 움직임 */}
        <script defer src={`${basePath}/js/reveal.js`} />
      </body>
    </html>
  );
}
