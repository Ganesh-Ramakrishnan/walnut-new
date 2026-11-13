import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Test Flakiness & Maintenance Cost Calculator | WalnutAI",
  description:
    "Calculate the true financial and engineering cost of flaky CI/CD tests, broken selectors, and pipeline maintenance eliminated by WalnutAI's self-healing test automation.",
  alternates: {
    canonical: "/tools/maintenance",
  },
};

export default function MaintenanceCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

