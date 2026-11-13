import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HTML Sitemap | All Pages & Blog Directory | WalnutAI",
  description:
    "Explore the complete sitemap directory for WalnutAI, including all platform products, AI features, company information, legal policies, and published blog articles.",
  alternates: {
    canonical: "/sitemap",
  },
};

export default function SitemapLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
