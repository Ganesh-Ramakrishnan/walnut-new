import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.walnutai.ai";

export const metadata: Metadata = {
  title: {
    template: "%s | WalnutAI Blog",
    default: "Blog | WalnutAI - Autonomous Quality Engineering",
  },
  description:
    "Insights, deep-dives, and updates on AI-driven quality engineering, autonomous test generation, and modern developer workflows.",
  keywords: [
    "AI Software Testing",
    "Autonomous Quality Engineering",
    "Test Automation",
    "QA AI Agents",
    "DevOps",
    "WalnutAI",
  ],
  authors: [{ name: "WalnutAI Team" }],
  openGraph: {
    type: "website",
    title: "WalnutAI Blog",
    description:
      "Insights, deep-dives, and updates on AI-driven quality engineering, autonomous test generation, and modern developer workflows.",
    url: `${siteUrl}/blog`,
    siteName: "WalnutAI",
    images: [
      {
        url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "WalnutAI Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WalnutAI Blog",
    description:
      "Insights, deep-dives, and updates on AI-driven quality engineering, autonomous test generation, and modern developer workflows.",
    images: [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  alternates: {
    canonical: `${siteUrl}/blog`,
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">{children}</main>
    </div>
  );
}
