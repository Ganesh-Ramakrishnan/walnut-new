import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.walnutai.ai";

export const metadata: Metadata = {
  title: "Integrations | WalnutAI - Connect Your Entire Dev Stack",
  description:
    "Seamlessly integrate WalnutAI with GitHub, GitLab, Jira, Azure DevOps, Figma, Slack, Linear, and CI/CD tools to automate testing and code generation.",
  keywords: [
    "WalnutAI Integrations",
    "GitHub Integration",
    "Jira Integration",
    "Azure DevOps",
    "Figma AI",
    "CI/CD Testing",
    "DevOps Automation",
  ],
  openGraph: {
    type: "website",
    title: "WalnutAI Integrations - Connect Your Entire Dev Stack",
    description:
      "Connect WalnutAI to your repos, issue trackers, designs, and CI/CD pipelines for autonomous software delivery.",
    url: `${siteUrl}/integrations`,
    siteName: "WalnutAI",
    images: [
      {
        url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "WalnutAI Integrations",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WalnutAI Integrations - Connect Your Entire Dev Stack",
    description:
      "Connect WalnutAI to your repos, issue trackers, designs, and CI/CD pipelines.",
    images: [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  alternates: {
    canonical: `${siteUrl}/integrations`,
  },
};

export default function IntegrationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col min-h-screen bg-transparent">{children}</div>;
}
