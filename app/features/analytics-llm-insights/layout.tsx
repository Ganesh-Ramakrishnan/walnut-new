import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Analytics & LLM Insights | WalnutAI",
  description:
    "Engineering velocity intelligence, defect leakage tracking, sprint requirement coverage trends, and actionable AI insights for technical leaders.",
  alternates: {
    canonical: "/features/analytics-llm-insights",
  },
};

export default function AnalyticsLLMInsightsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col min-h-screen">{children}</div>;
}
