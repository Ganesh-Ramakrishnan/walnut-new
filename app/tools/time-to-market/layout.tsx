import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sprint Velocity & Time-to-Market Accelerator Calculator | WalnutAI",
  description:
    "Calculate days shaved off every release cycle and your increase in feature ship rate by automating Jira story decomposition, code generation, and test creation.",
  alternates: {
    canonical: "/tools/time-to-market",
  },
};

export default function TimeToMarketCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

