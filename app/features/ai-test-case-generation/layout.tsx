import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Test Case Generation | WalnutAI",
  description:
    "Generate comprehensive, requirement-linked test cases automatically from user stories, PRDs, and acceptance criteria.",
};

export default function AITestCaseGenerationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col min-h-screen">{children}</div>;
}
