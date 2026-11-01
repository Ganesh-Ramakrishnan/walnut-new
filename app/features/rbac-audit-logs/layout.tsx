import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "RBAC & Enterprise Audit Logs | WalnutAI",
  description:
    "Enterprise-grade role-based access control, cryptographic verification, and tamper-evident audit logging for software governance.",
  alternates: {
    canonical: "/features/rbac-audit-logs",
  },
};

export default function RBACAuditLogsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="flex flex-col min-h-screen">{children}</div>;
}
