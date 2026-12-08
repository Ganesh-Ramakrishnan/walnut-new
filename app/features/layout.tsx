export default function FeaturesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Pages render their own <main>; the designs end with "Related features" / CTA,
  // so no extra blog block is appended here.
  return <>{children}</>;
}
