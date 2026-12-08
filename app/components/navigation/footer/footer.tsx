import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Autopilot", href: "/products/autopilot" },
      { label: "Pricing", href: "/pricing" },
      { label: "Integrations", href: "/integrations" },
      { label: "Compare", href: "/pricing#compare" },
    ],
  },
  {
    title: "Tools",
    links: [
      { label: "ROI Calculator", href: "/tools/roi" },
      { label: "Time to Market", href: "/tools/time-to-market" },
      { label: "Maintenance Estimator", href: "/tools/maintenance" },
      { label: "Risk Loss Calculator", href: "/tools/risk-loss" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Changelog", href: "/changelog" },
      { label: "Docs", href: "https://docs.walnutai.ai/" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms and Conditions", href: "/terms" },
      { label: "Security Policy", href: "/security" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto max-w-[1160px] px-5 pb-10 pt-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.3fr_2.7fr]">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-[#B4BCCB]">
              From intent to release. Built fast. Miss Nothing.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                  {col.title}
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-[14px] text-[#B4BCCB] transition-colors hover:text-white"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-6 text-[13px] text-[#8A94A6]">
          &copy; {new Date().getFullYear()} WalnutAI. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
