"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Eyebrow,
  Heading,
  HeroGlow,
  PrimaryButton,
  SecondaryButton,
  SIGNUP_URL,
} from "@/components/brand/ui";
import { BrainMark } from "@/components/brand/Logo";
import { FaqList } from "@/components/feature-page/FeaturePage";

const CONTAINER = "mx-auto w-full max-w-[1160px] px-5 sm:px-8";

const FAQS = [
  {
    question: "Is there a free trial?",
    answer:
      "Yes, every plan comes with a 14-day free trial so you can experience the value of WalnutAI before committing.",
  },
  {
    question: "What happens when my trial ends?",
    answer:
      "You will be prompted to upgrade to a paid plan. If you choose not to, your account will be paused until you subscribe.",
  },
  {
    question: "Can I switch plans later?",
    answer:
      "Absolutely. You can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.",
  },
  {
    question: "How does annual billing work?",
    answer:
      "With annual billing, you pay upfront for the entire year and receive a 10% discount compared to monthly billing.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards, PayPal, and wire transfers for Enterprise customers.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "Yes. If WalnutAI doesn't save you at least 10 hours in your first month on the Explorer plan, we'll refund your subscription.",
  },
];

type Cell = boolean | string;
type FeatureRow = {
  name: string;
  free: Cell;
  explorer: Cell;
  team: Cell;
  enterprise: Cell;
};

const FEATURE_GROUPS: { category: string; rows: FeatureRow[] }[] = [
  {
    category: "Workspace",
    rows: [
      { name: "Projects", free: "Unlimited", explorer: "Up to 5", team: "Unlimited", enterprise: "Unlimited" },
      { name: "Users", free: "Unlimited", explorer: "Up to 5", team: "Up to 10", enterprise: "Unlimited" },
      { name: "Role based access (custom roles)", free: true, explorer: false, team: false, enterprise: true },
      { name: "Custom domains", free: true, explorer: false, team: true, enterprise: true },
    ],
  },
  {
    category: "Requirements & Code",
    rows: [
      { name: "Story generation (BRD/FRS/Audio/Video)", free: true, explorer: true, team: true, enterprise: true },
      { name: "Upload code repo", free: true, explorer: true, team: true, enterprise: true },
      { name: "VS Code extension", free: true, explorer: false, team: true, enterprise: true },
      { name: "GitLab / GitHub / Bitbucket / Azure", free: true, explorer: false, team: true, enterprise: true },
      { name: "Jira / Azure integration", free: true, explorer: true, team: true, enterprise: true },
      { name: "Figma integration", free: true, explorer: true, team: true, enterprise: true },
    ],
  },
  {
    category: "Testing",
    rows: [
      { name: "Test case generation", free: true, explorer: true, team: true, enterprise: true },
      { name: "Test data management", free: true, explorer: false, team: true, enterprise: true },
      { name: "Import Playwright scripts", free: true, explorer: false, team: true, enterprise: true },
      { name: "Generate Playwright scripts", free: true, explorer: false, team: true, enterprise: true },
      { name: "Test suites & execution", free: true, explorer: true, team: true, enterprise: true },
      { name: "Web & API execution (hybrid)", free: true, explorer: false, team: true, enterprise: true },
      { name: "Mobile test execution (Android/iOS)", free: true, explorer: false, team: true, enterprise: true },
      { name: "Import from qTest / TestRail", free: "Coming soon", explorer: false, team: true, enterprise: true },
    ],
  },
  {
    category: "Gap Analysis & Reports",
    rows: [
      { name: "Gap analysis (stories → code → tests)", free: true, explorer: true, team: true, enterprise: true },
      { name: "Shareable gap reports", free: true, explorer: true, team: true, enterprise: true },
      { name: "Exportable execution reports", free: true, explorer: false, team: true, enterprise: true },
    ],
  },
  {
    category: "Security & Support",
    rows: [
      { name: "Ticket based support", free: true, explorer: false, team: true, enterprise: true },
      { name: "SSO / SAML", free: false, explorer: false, team: false, enterprise: true },
      { name: "Cloud & parallel executions", free: false, explorer: false, team: false, enterprise: true },
      { name: "On-premise / private cloud", free: false, explorer: false, team: false, enterprise: true },
      { name: "Audit logs", free: false, explorer: false, team: false, enterprise: true },
      { name: "Dedicated support & SLA", free: false, explorer: false, team: false, enterprise: true },
    ],
  },
];

const AUTOBOT_POINTS = [
  "Builds a complete application from your idea",
  "Creates and updates requirements automatically",
  "Generates test cases alongside the app",
  "Keeps requirements, code and tests aligned",
  "Identifies and reduces gaps across the flow",
  "Reflects changes everywhere, no manual effort",
];

const TRUST = [
  "14-day free trial on every plan",
  "No credit card required",
  "SOC2 Type II Certified",
  "GDPR Ready",
];

type Plan = {
  name: string;
  tagline: string;
  price: string;
  unit?: string;
  note: string;
  cta: { label: string; href: string };
  outcomes: string[];
  footnote: string;
  featured?: boolean;
};

/* ------------------------------------------------------------------ */

function BillingToggle({
  isAnnual,
  onChange,
}: {
  isAnnual: boolean;
  onChange: (annual: boolean) => void;
}) {
  const base =
    "inline-flex items-center gap-2 rounded-full px-5 py-2 text-[14px] font-semibold transition-colors";
  return (
    <div
      role="radiogroup"
      aria-label="Billing period"
      className="inline-flex items-center gap-1 rounded-full border border-line bg-surface p-1 shadow-[0_1px_2px_rgba(16,24,40,0.05)]"
    >
      <button
        type="button"
        role="radio"
        aria-checked={!isAnnual}
        onClick={() => onChange(false)}
        className={cn(base, !isAnnual ? "bg-navy text-white" : "text-ink hover:text-brand-ink")}
      >
        Monthly
      </button>
      <button
        type="button"
        role="radio"
        aria-checked={isAnnual}
        onClick={() => onChange(true)}
        className={cn(base, isAnnual ? "bg-navy text-white" : "text-ink hover:text-brand-ink")}
      >
        Annual
        <span className="rounded-full bg-[#ECFDF3] dark:bg-[#12B76A]/15 px-2 py-0.5 text-[11px] font-bold text-[#067647] dark:text-[#47CD89]">
          −10%
        </span>
      </button>
    </div>
  );
}

function FilledCheck({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "mt-[1px] flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-brand text-white",
        className,
      )}
    >
      <Check className="h-3 w-3" strokeWidth={3.5} />
    </span>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  const dark = !!plan.featured;
  return (
    <div
      className={cn(
        "relative flex flex-col rounded-[20px] p-6",
        dark
          ? "bg-navy text-white shadow-[0_24px_48px_-12px_rgba(15,23,41,0.35)]"
          : "border border-line bg-surface shadow-[0_1px_2px_rgba(16,24,40,0.04)]",
      )}
    >
      <div className="flex h-7 items-start">
        {dark && (
          <span className="rounded-full bg-[#FDBA74] px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.1em] text-navy">
            Most teams choose this
          </span>
        )}
      </div>

      <h3 className={cn("mt-5 text-[20px] font-bold", dark ? "text-white" : "text-ink")}>
        {plan.name}
      </h3>
      <p
        className={cn(
          "mt-1.5 min-h-[40px] text-[13.5px] leading-snug",
          dark ? "text-white/65" : "text-subtle",
        )}
      >
        {plan.tagline}
      </p>

      <div className="mt-5 flex items-baseline gap-1.5">
        <span
          className={cn(
            "text-[44px] font-extrabold leading-none tracking-[-0.03em]",
            dark ? "text-white" : "text-ink",
          )}
        >
          {plan.price}
        </span>
        {plan.unit && (
          <span className={cn("text-[14px]", dark ? "text-white/65" : "text-subtle")}>
            {plan.unit}
          </span>
        )}
      </div>
      <p className={cn("mt-2 text-[12.5px]", dark ? "text-white/65" : "text-subtle")}>
        {plan.note}
      </p>

      {dark ? (
        <PrimaryButton href={plan.cta.href} size="lg" className="mt-5 w-full">
          {plan.cta.label}
        </PrimaryButton>
      ) : (
        <SecondaryButton href={plan.cta.href} size="lg" className="mt-5 w-full">
          {plan.cta.label}
        </SecondaryButton>
      )}

      <div className={cn("mt-5 border-t", dark ? "border-white/10" : "border-line")} />

      <p
        className={cn(
          "mt-5 text-[11.5px] font-bold uppercase tracking-[0.12em]",
          dark ? "text-white/60" : "text-subtle",
        )}
      >
        Key outcomes
      </p>
      <ul className="mt-4 space-y-3">
        {plan.outcomes.map((o) => (
          <li key={o} className="flex gap-2.5">
            <FilledCheck />
            <span
              className={cn(
                "text-[13.5px] font-semibold leading-snug",
                dark ? "text-white" : "text-ink",
              )}
            >
              {o}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6">
        <div
          className={cn(
            "rounded-lg px-3.5 py-3 text-[13px] leading-relaxed",
            dark ? "bg-white/[0.06] text-[#FDBA74]" : "bg-brand-soft text-brand-ink",
          )}
        >
          {plan.footnote}
        </div>
      </div>
    </div>
  );
}

function CompareCell({ value, highlight }: { value: Cell; highlight?: boolean }) {
  let content: React.ReactNode;
  if (value === true) {
    content = <Check className="mx-auto h-[18px] w-[18px] text-brand" strokeWidth={2.5} aria-label="Included" />;
  } else if (value === false) {
    content = (
      <span className="text-subtle/60" aria-label="Not included">
        —
      </span>
    );
  } else if (value.toLowerCase() === "coming soon") {
    content = (
      <span className="inline-flex rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-semibold text-subtle">
        Coming soon
      </span>
    );
  } else {
    content = <span className="text-[14px] font-semibold text-ink">{value}</span>;
  }
  return (
    <td
      className={cn(
        "border-b border-line px-4 py-3.5 text-center align-middle",
        highlight && "bg-brand-soft",
      )}
    >
      {content}
    </td>
  );
}

/* ------------------------------------------------------------------ */

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false);
  const billed = isAnnual ? "Billed annually" : "Billed monthly";

  const plans: Plan[] = [
    {
      name: "Free Trial",
      tagline: "Everything you need to get started",
      price: "$0",
      note: "14-day trial",
      cta: { label: "Start Free Trial", href: SIGNUP_URL },
      outcomes: [
        "Build apps and websites by describing your idea",
        "Your first requirement-to-code analysis in minutes",
        "Create and run automated tests instantly",
        "See your workflow become a working system",
      ],
      footnote: "No credit card required. Full platform access in minutes.",
    },
    {
      name: "Explorer",
      tagline: "For teams ready to ship faster",
      price: `$${isAnnual ? "13.50" : "15"}`,
      unit: "/ user / mo",
      note: billed,
      cta: { label: "Upgrade to Explorer", href: SIGNUP_URL },
      outcomes: [
        "Save 15+ hours per sprint",
        "Catch 40+ gaps per project",
        "Reduce manual testing by 50%",
      ],
      footnote:
        "Save at least 10 hours in your first month — or we refund your subscription.",
    },
    {
      name: "Team",
      tagline: "For teams who can't afford production bugs",
      price: `$${isAnnual ? "54" : "60"}`,
      unit: "/ user / mo",
      note: billed,
      cta: { label: "Start Team Trial", href: SIGNUP_URL },
      outcomes: [
        "Cut production defects by 80%",
        "95%+ requirements coverage",
        "Ship 2x faster",
      ],
      footnote:
        "Teams on this plan ship 2.3x more features per quarter while reducing bugs by 73%.",
      featured: true,
    },
    {
      name: "Enterprise",
      tagline: "For organizations where failure isn't an option",
      price: "Custom",
      note: "Volume & on-prem options",
      cta: { label: "Talk to Us", href: "/contact" },
      outcomes: [
        "Zero-downtime deployments",
        "Complete audit compliance",
        "10x scale efficiency",
      ],
      footnote:
        "A dedicated team helps you hit specific quality metrics within 90 days.",
    },
  ];

  return (
    <main className="flex min-h-screen flex-col bg-surface">
      {/* Hero + plans */}
      <section className="relative isolate overflow-hidden bg-canvas pb-16 pt-16 sm:pt-20">
        <HeroGlow />
        <div className={CONTAINER}>
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>Pricing</Eyebrow>
            <Heading as="h1" className="mt-4">
              Plans that pay for themselves
            </Heading>
            <p className="mx-auto mt-5 max-w-[620px] text-[17px] leading-relaxed text-body">
              Start free. Upgrade when WalnutAI starts saving you real release risk.
              Every plan includes a 14-day trial.
            </p>
            <div className="mt-7 flex justify-center">
              <BillingToggle isAnnual={isAnnual} onChange={setIsAnnual} />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {plans.map((p) => (
              <PlanCard key={p.name} plan={p} />
            ))}
          </div>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
            {TRUST.map((t) => (
              <li key={t} className="flex items-center gap-2 text-[14px] font-medium text-body">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* AutoBot add-on */}
      <section className="py-16 sm:py-20">
        <div className={CONTAINER}>
          <div className="relative overflow-hidden rounded-[24px] border border-brand-line/70 bg-brand-soft p-7 sm:p-11">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-[340px] w-[340px] rounded-full border border-brand-line/70"
            />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
              <div>
                <span className="inline-flex rounded-full bg-brand px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-white">
                  Add-on
                </span>
                <h2 className="mt-4 text-[34px] font-extrabold tracking-[-0.03em] text-ink">
                  AutoBot
                </h2>
                <p className="mt-3 max-w-[480px] text-[16px] leading-relaxed text-body">
                  Go from an idea to a fully built application — with requirements,
                  development and test cases kept in sync, so nothing gets missed.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
                  <PrimaryButton href="/contact" size="lg">
                    Get AutoBot pricing
                  </PrimaryButton>
                  <span className="text-[13px] font-semibold text-brand-ink">
                    Custom pricing · Available on all licenses
                  </span>
                </div>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {AUTOBOT_POINTS.map((pt) => (
                  <li
                    key={pt}
                    className="flex gap-2.5 rounded-xl border border-brand-line/60 bg-surface px-4 py-3"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" strokeWidth={3} />
                    <span className="text-[14px] font-semibold leading-snug text-ink">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Feature comparison */}
      <section id="compare" className="scroll-mt-24 py-12 sm:py-16">
        <div className={CONTAINER}>
          <div className="text-center">
            <Heading>Feature comparison</Heading>
            <p className="mt-3 text-[16px] text-body">
              Find the perfect fit for your team&apos;s workflow.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[720px] border-separate border-spacing-0 text-left">
              <colgroup>
                <col className="w-[40%]" />
                <col className="w-[15%]" />
                <col className="w-[15%]" />
                <col className="w-[15%]" />
                <col className="w-[15%]" />
              </colgroup>
              <thead>
                <tr>
                  <th className="px-0 py-4 text-[13px] font-semibold text-subtle">Feature</th>
                  <th className="px-4 py-4 text-center text-[15px] font-bold text-ink">Free Trial</th>
                  <th className="px-4 py-4 text-center text-[15px] font-bold text-ink">Explorer</th>
                  <th className="rounded-t-xl bg-brand-soft px-4 py-4 text-center text-[15px] font-bold text-brand-ink">
                    Team
                  </th>
                  <th className="px-4 py-4 text-center text-[15px] font-bold text-ink">Enterprise</th>
                </tr>
              </thead>
              {FEATURE_GROUPS.map((g, gi) => (
                <tbody key={g.category}>
                  <tr>
                    <td
                      colSpan={3}
                      className={cn(
                        "border-b border-line pb-3 text-[11.5px] font-bold uppercase tracking-[0.12em] text-brand-ink",
                        gi === 0 ? "pt-5" : "pt-8",
                      )}
                    >
                      {g.category}
                    </td>
                    <td className="border-b border-line bg-brand-soft" />
                    <td className="border-b border-line" />
                  </tr>
                  {g.rows.map((r) => (
                    <tr key={r.name}>
                      <td className="border-b border-line py-3.5 pr-4 text-[14px] text-ink">
                        {r.name}
                      </td>
                      <CompareCell value={r.free} />
                      <CompareCell value={r.explorer} />
                      <CompareCell value={r.team} highlight />
                      <CompareCell value={r.enterprise} />
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[760px] px-5 sm:px-8">
          <Heading className="text-center">Frequently asked questions</Heading>
          <FaqList faqs={FAQS} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="pb-20 pt-8 sm:pb-24">
        <div className={CONTAINER}>
          <div className="relative overflow-hidden rounded-[24px] bg-navy px-6 py-14 text-center sm:py-16">
            <BrainMark className="mx-auto h-11 w-11" />
            <h2 className="mt-5 text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em] text-white sm:text-[40px]">
              Ready to ship with confidence?
            </h2>
            <p className="mt-4 text-[16px] text-white/75">
              Start your 14-day free trial today. No credit card required.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <PrimaryButton href={SIGNUP_URL} size="lg">
                Get Started Free
              </PrimaryButton>
              <SecondaryButton
                href="/contact"
                size="lg"
                className="border-white/15 bg-navy text-white hover:bg-navy-2"
              >
                Talk to sales
              </SecondaryButton>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
