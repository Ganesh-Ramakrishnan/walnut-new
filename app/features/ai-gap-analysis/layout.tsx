import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Gap Analysis | WalnutAI",
  description:
    "Find what's missing between requirements, tests, and code before sprint end. Prevent regression bugs and eliminate software blind spots.",
  alternates: {
    canonical: "/features/ai-gap-analysis",
  },
};

export default function AIGapAnalysisLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col min-h-screen">{children}</div>;
}
