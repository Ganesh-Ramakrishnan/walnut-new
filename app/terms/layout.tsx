import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use | WalnutAI",
  description:
    "Review the Terms of Use governing your access to and use of WalnutAI's platform, cloud services, on-premise software, and AI products.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
