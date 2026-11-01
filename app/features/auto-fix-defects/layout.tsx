import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Auto-Fix Defects | WalnutAI",
  description:
    "Autonomous defect remediation. WalnutAI detects test failures, localizes root causes, and generates verified code fixes with regression testing.",
  alternates: {
    canonical: "/features/auto-fix-defects",
  },
};

export default function AutoFixDefectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col min-h-screen">{children}</div>;
}
