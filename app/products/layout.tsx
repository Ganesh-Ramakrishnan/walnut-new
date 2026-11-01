import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products | WalnutAI",
  description: "Explore our suite of AI-powered tools.",
  alternates: {
    canonical: "/products",
  },
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col min-h-screen">{children}</div>;
}
