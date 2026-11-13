import { RecentBlogsSection } from "@/components/RecentBlogsSection";

export default function FeaturesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">{children}</main>
      <RecentBlogsSection />
    </div>
  );
}
