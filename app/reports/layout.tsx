import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compliance & Security Reports | WalnutAI",
  description:
    "Explore WalnutAI certifications, security audits, and compliance documentation including ISO/IEC 27001:2022.",
  alternates: {
    canonical: "/reports",
  },
};

export default function ReportsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
