import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Test Execution & Reporting | WalnutAI",
  description:
    "Unified test execution metrics, automated pass/fail rollups, and flaky test detection across unit, integration, and E2E pipelines.",
  alternates: {
    canonical: "/features/test-execution-reporting",
  },
};

export default function TestExecutionReportingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col min-h-screen">{children}</div>;
}
