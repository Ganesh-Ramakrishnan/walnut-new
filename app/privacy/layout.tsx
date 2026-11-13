import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | WalnutAI",
  description:
    "Learn how WalnutAI collects, uses, and protects your personal information and customer data across our services.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
