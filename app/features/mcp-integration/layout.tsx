import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MCP Integration | WalnutAI",
  description:
    "Connect external Model Context Protocol servers directly into WalnutAI. Empower AI agents to call Figma, databases, GitHub, and internal APIs seamlessly.",
  alternates: {
    canonical: "/features/mcp-integration",
  },
};

export default function MCPIntegrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col min-h-screen">{children}</div>;
}
