import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Requirements Traceability Matrix (RTM) | WalnutAI",
  description:
    "Interactive D3.js visualization mapping Epic to Feature, Story, Test Case, and Defect relationships automatically as your project evolves.",
  alternates: {
    canonical: "/features/requirement-traceability-matrix",
  },
};

export default function RTMLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col min-h-screen">{children}</div>;
}
