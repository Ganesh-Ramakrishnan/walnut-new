import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Get in Touch | WalnutAI",
  description:
    "Whether you want a demo, have questions about pricing, or need enterprise support — we're here to help. Reach out to the WalnutAI team.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
