import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jira & Azure DevOps Import | WalnutAI",
  description:
    "Synchronize stories and requirements bidirectionally with Jira and Azure DevOps. Custom field mapping with zero manual re-entry.",
  alternates: {
    canonical: "/features/jira-azure-import",
  },
};

export default function JiraAzureImportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col min-h-screen">{children}</div>;
}
