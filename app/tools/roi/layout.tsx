import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Autonomous Quality Engineering ROI Calculator | WalnutAI",
  description:
    "Calculate your engineering ROI, annual cost savings, and payback period by comparing WalnutAI subscription costs against hours saved across test script authoring, flakiness triage, and defect fixing.",
  alternates: {
    canonical: "/tools/roi",
  },
};

export default function RoiCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
