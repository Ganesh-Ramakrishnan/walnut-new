import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cloud Agent | WalnutAI",
  description:
    "Autonomous end-to-end software engineering agent. Implements sprint stories, writes code, produces tests, and submits ready-to-review pull requests.",
  alternates: {
    canonical: "/features/cloud-agent",
  },
};

export default function CloudAgentFeatureLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col min-h-screen">{children}</div>;
}
