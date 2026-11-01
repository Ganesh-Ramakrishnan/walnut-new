import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VS Code Extension | WalnutAI",
  description:
    "Your AI Coding Assistant Lives in VS Code. Ask, Plan, and Agent modes directly in your IDE with autonomous sub-agents and full codebase context.",
  alternates: {
    canonical: "/products/vs-code",
  },
};

export default function VSCodeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col min-h-screen">{children}</div>;
}
