import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Figma Import & Vision AI | WalnutAI",
  description:
    "Direct Figma API integration with Vision AI. Extract UI flows, interactive states, form validations, and dev-ready user stories directly from design frames.",
  alternates: {
    canonical: "/features/figma-import",
  },
};

export default function FigmaImportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col min-h-screen">{children}</div>;
}
