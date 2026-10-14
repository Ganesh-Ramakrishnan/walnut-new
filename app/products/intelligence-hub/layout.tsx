import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Intelligence Hub | WalnutAI",
  description: "AI-Powered Insights for Intelligent Decision-Making",
};

export default function AutopilotLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col min-h-screen">{children}</div>;
}
