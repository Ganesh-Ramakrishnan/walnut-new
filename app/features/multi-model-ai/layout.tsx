import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Multi-Model AI Architecture | WalnutAI",
  description:
    "Leverage the right AI model for each specific SDLC task. Route between frontier reasoning, coding, and extraction models automatically.",
  alternates: {
    canonical: "/features/multi-model-ai",
  },
};

export default function MultiModelAILayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col min-h-screen">{children}</div>;
}
