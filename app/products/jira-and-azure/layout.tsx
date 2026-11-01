import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jira & Azure DevOps Integration | WalnutAI",
  description:
    "Sync Stories into WalnutAI Automatically. Import user stories and work items from Jira or Azure DevOps with custom field mapping and bidirectional sync.",
  alternates: {
    canonical: "/products/jira-and-azure",
  },
};

export default function JiraAndAzureLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col min-h-screen">{children}</div>;
}
