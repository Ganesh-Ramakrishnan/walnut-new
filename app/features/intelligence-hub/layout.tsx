import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Intelligence Hub | WalnutAI",
  description:
    "Universal document ingestion turning Word, PDF, Excel, CSV, PowerPoint, and Figma files into structured user stories, acceptance criteria, and technical modules.",
  alternates: {
    canonical: "/features/intelligence-hub",
  },
};

export default function IntelligenceHubFeatureLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col min-h-screen">{children}</div>;
}
