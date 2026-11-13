import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engineering Calculators & Estimators | WalnutAI",
  description:
    "Explore WalnutAI calculators to measure ROI, calculate maintenance savings, assess production bug risk, and calculate sprint velocity acceleration.",
  alternates: {
    canonical: "/tools",
  },
};

export default function ToolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

