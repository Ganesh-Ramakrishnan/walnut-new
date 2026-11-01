import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Smart Test Recording | WalnutAI",
  description:
    "Record real user actions in browser sessions and automatically convert them into maintainable, selector-resilient Playwright & Cypress test suites.",
  alternates: {
    canonical: "/features/smart-test-recording",
  },
};

export default function SmartTestRecordingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col min-h-screen">{children}</div>;
}
