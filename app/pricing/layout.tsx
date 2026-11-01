import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing - AI Software Delivery Plans | WalnutAI",
  description:
    "Start free. Upgrade when WalnutAI starts saving you real release risk. Every plan includes a 14-day trial.",
  alternates: {
    canonical: "/pricing",
  },
};

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
