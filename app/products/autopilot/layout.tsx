import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Autopilot | WalnutAI",
  description:
    "Assign a Story. Wake Up to a Pull Request. WalnutAI's Cloud Agent automates your software development lifecycle.",
  alternates: {
    canonical: "/products/autopilot",
  },
};

export default function AutopilotLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col min-h-screen">{children}</div>;
}
