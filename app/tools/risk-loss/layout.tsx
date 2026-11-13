import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Production Defect & Release Risk Loss Calculator | WalnutAI",
  description:
    "Calculate financial losses, SLA penalties, and customer churn averted by detecting requirement mismatches and code-to-story gaps before deployment.",
  alternates: {
    canonical: "/tools/risk-loss",
  },
};

export default function RiskLossCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

