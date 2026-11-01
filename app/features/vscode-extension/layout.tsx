import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VS Code Extension | WalnutAI",
  description:
    "Your AI coding assistant inside VS Code. Ask, Plan, and Agent modes with grounded codebase answers, multi-agent fleet execution, and native inline diff reviews.",
  alternates: {
    canonical: "/features/vscode-extension",
  },
};

export default function VSCodeExtensionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col min-h-screen">{children}</div>;
}
