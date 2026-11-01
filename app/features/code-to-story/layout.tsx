import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Code-to-Story Reverse Engineering | WalnutAI",
  description:
    "Reverse engineer existing codebases into structured user stories, acceptance criteria, and architecture documentation automatically.",
  alternates: {
    canonical: "/features/code-to-story",
  },
};

export default function CodeToStoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col min-h-screen">{children}</div>;
}
