import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Security Policy | WalnutAI",
  description:
    "Explore WalnutAI's comprehensive security architecture, data protection, compliance commitments, and incident response practices.",
  alternates: {
    canonical: "/security",
  },
};

export default function SecurityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
