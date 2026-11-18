"use client";

import { AnimatedHeading } from "@/components/AnimatedHeading";
import React, { useState } from "react";
import Link from "next/link";
import { Check, Info, Sparkles, Plus, Minus, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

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

const FEATURES_COMPARE = [
  {
    name: "Projects",
    free: "Unlimited",
    explorer: "Up to 5",
    team: "Unlimited",
    enterprise: "Unlimited",
  },
  {
    name: "Users",
    free: "Unlimited",
    explorer: "Up to 5",
    team: "Up to 10",
    enterprise: "Unlimited",
  },
  {
    name: "Story generation (BRD/FRS/Audio/Video)",
    free: true,
    explorer: true,
    team: true,
    enterprise: true,
  },
  {
    name: "Role based access (custom roles)",
    free: true,
    explorer: false,
    team: false,
    enterprise: true,
  },
  {
    name: "Custom domains",
    free: true,
    explorer: false,
    team: true,
    enterprise: true,
  },
  {
    name: "Upload code repo",
    free: true,
    explorer: true,
    team: true,
    enterprise: true,
  },
  {
    name: "VS Code extension",
    free: true,
    explorer: false,
    team: true,
    enterprise: true,
  },
  {
    name: "Import Playwright scripts",
    free: true,
    explorer: false,
    team: true,
    enterprise: true,
  },
  {
    name: "Generate Playwright scripts",
    free: true,
    explorer: false,
    team: true,
    enterprise: true,
  },
  {
    name: "Test Case Generation",
    free: true,
    explorer: true,
    team: true,
    enterprise: true,
  },
  {
    name: "Test data management",
    free: true,
    explorer: false,
    team: true,
    enterprise: true,
  },
  {
    name: "Gap analysis (stories → code → tests)",
    free: true,
    explorer: true,
    team: true,
    enterprise: true,
  },
  {
    name: "Jira / Azure integration",
    free: true,
    explorer: true,
    team: true,
    enterprise: true,
  },
  {
    name: "Figma integration",
    free: true,
    explorer: true,
    team: true,
    enterprise: true,
  },
  {
    name: "Test suites & execution",
    free: true,
    explorer: true,
    team: true,
    enterprise: true,
  },
  {
    name: "Web & API execution (hybrid)",
    free: true,
    explorer: false,
    team: true,
    enterprise: true,
  },
  {
    name: "Exportable execution reports",
    free: true,
    explorer: false,
    team: true,
    enterprise: true,
  },
  {
    name: "Shareable gap reports",
    free: true,
    explorer: true,
    team: true,
    enterprise: true,
  },
  {
    name: "GitLab / GitHub / Bitbucket / Azure",
    free: true,
    explorer: false,
    team: true,
    enterprise: true,
  },
  {
    name: "Mobile test execution (Android/iOS)",
    free: true,
    explorer: false,
    team: true,
    enterprise: true,
  },
  {
    name: "Import from Qtest / TestRail",
    free: "Coming Soon",
    explorer: false,
    team: true,
    enterprise: true,
  },
  {
    name: "Ticket based support",
    free: true,
    explorer: false,
    team: true,
    enterprise: true,
  },
  {
    name: "SSO / SAML",
    free: false,
    explorer: false,
    team: false,
    enterprise: true,
  },
  {
    name: "Cloud & parallel executions",
    free: false,
    explorer: false,
    team: false,
    enterprise: true,
  },
  {
    name: "On-premise / private cloud",
    free: false,
    explorer: false,
    team: false,
    enterprise: true,
  },
  {
    name: "Audit logs",
    free: false,
    explorer: false,
    team: false,
    enterprise: true,
  },
  {
    name: "Dedicated support & SLA",
    free: false,
    explorer: false,
    team: false,
    enterprise: true,
  },
];

function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-border py-4">
      <button
        className="flex w-full items-center justify-between text-left focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-medium text-foreground">{question}</span>
        {isOpen ? (
          <Minus className="h-5 w-5 text-muted-foreground transition-transform duration-200" />
        ) : (
          <Plus className="h-5 w-5 text-muted-foreground transition-transform duration-200" />
        )}
      </button>
      <div
        className={cn(
          "grid transition-all duration-200 ease-in-out",
          isOpen
            ? "grid-rows-[1fr] opacity-100 mt-4"
            : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <p className="text-muted-foreground text-sm leading-relaxed">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <main className="flex flex-col min-h-screen pt-24 pb-20 overflow-hidden relative">
      {/* Background decorations */}
      <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-orange-500/10 to-transparent -z-10 pointer-events-none" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <AnimatedHeading as="h1" className="text-4xl md:text-5xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
            Plans That Pay for Themselves
          </AnimatedHeading>
          <p className="text-lg text-muted-foreground mb-10">
            Start free. Upgrade when WalnutAI starts saving you real release
            risk. Every plan includes a 14-day trial.
          </p>

          <div className="flex items-center justify-center gap-3">
            <span
              className={cn(
                "text-sm font-medium transition-colors",
                !isAnnual ? "text-foreground" : "text-muted-foreground",
              )}
            >
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 bg-muted border border-border"
            >
              <span className="sr-only">Toggle annual billing</span>
              <span
                className={cn(
                  "inline-block h-4 w-4 transform rounded-full bg-orange-500 transition-transform",
                  isAnnual ? "translate-x-6" : "translate-x-1",
                )}
              />
            </button>
            <span
              className={cn(
                "text-sm font-medium transition-colors flex items-center gap-1.5",
                isAnnual ? "text-foreground" : "text-muted-foreground",
              )}
            >
              Annual{" "}
              <span className="bg-orange-500/10 text-orange-600 text-xs font-semibold px-2 py-0.5 rounded-full">
                -10%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-24">
          {/* Free Trial */}
          <div className="rounded-2xl border border-border bg-card p-8 flex flex-col relative transition-all duration-300 hover:shadow-xl hover:border-orange-500/20 group">
            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">Free Trial</h3>
              <p className="text-sm text-muted-foreground min-h-[40px]">
                Everything You Need to Get Started
              </p>
            </div>
            <div className="mb-8">
              <span className="text-4xl font-bold">$0</span>
            </div>

            <Link
              href="https://app.walnutai.ai/signup"
              className="w-full mb-8 inline-flex justify-center items-center rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/80 px-4 py-2.5 text-sm font-semibold transition-all"
            >
              Start Free Trial
            </Link>

            <div className="flex flex-col gap-4 flex-grow text-sm">
              <p className="font-medium text-foreground">
                Key Outcomes You'll Achieve:
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex gap-3">
                  <Check className="h-5 w-5 text-orange-500 shrink-0" />
                  <span className="text-muted-foreground">
                    Build applications, websites by simply describing your idea
                    (prompt-to-development)
                  </span>
                </li>
                <li className="flex gap-3">
                  <Check className="h-5 w-5 text-orange-500 shrink-0" />
                  <span className="text-muted-foreground">
                    See your first requirement-to-code analysis in minutes
                  </span>
                </li>
                <li className="flex gap-3">
                  <Check className="h-5 w-5 text-orange-500 shrink-0" />
                  <span className="text-muted-foreground">
                    Instantly create and run automated tests
                  </span>
                </li>
                <li className="flex gap-3">
                  <Check className="h-5 w-5 text-orange-500 shrink-0" />
                  <span className="text-muted-foreground">
                    Experience how your workflow translates into a working
                    system
                  </span>
                </li>
              </ul>
              <div className="mt-auto pt-6 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  No credit card required. Get started in minutes with full
                  access to the WalnutAI platform.
                </p>
              </div>
            </div>
          </div>

          {/* Explorer */}
          <div className="rounded-2xl border border-border bg-card p-8 flex flex-col relative transition-all duration-300 hover:shadow-xl hover:border-orange-500/20 group">
            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">Explorer</h3>
              <p className="text-sm text-muted-foreground min-h-[40px]">
                For Teams Ready to Ship Faster
              </p>
            </div>
            <div className="mb-8 flex items-baseline gap-1">
              <span className="text-4xl font-bold">
                ${isAnnual ? "13.50" : "15"}
              </span>
              <span className="text-sm text-muted-foreground font-medium">
                / user / month
              </span>
            </div>

            <Link
              href="/contact"
              className="w-full mb-8 inline-flex justify-center items-center rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/80 px-4 py-2.5 text-sm font-semibold transition-all"
            >
              Upgrade to Explorer
            </Link>

            <div className="flex flex-col gap-4 flex-grow text-sm">
              <p className="font-medium text-foreground">
                Key Outcomes You'll Achieve:
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex gap-3">
                  <Check className="h-5 w-5 text-orange-500 shrink-0" />
                  <span className="text-muted-foreground">
                    Save 15+ hours/sprint
                  </span>
                </li>
                <li className="flex gap-3">
                  <Check className="h-5 w-5 text-orange-500 shrink-0" />
                  <span className="text-muted-foreground">
                    Catch 40+ gaps per project
                  </span>
                </li>
                <li className="flex gap-3">
                  <Check className="h-5 w-5 text-orange-500 shrink-0" />
                  <span className="text-muted-foreground">
                    Reduce manual testing by 50%
                  </span>
                </li>
              </ul>
              <div className="mt-auto pt-6 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  If WalnutAI doesn't save you at least 10 hours in your first
                  month, we'll refund your subscription.
                </p>
              </div>
            </div>
          </div>

          {/* Team */}
          <div className="rounded-2xl border-2 border-orange-500 bg-card p-8 flex flex-col relative transition-all duration-300 shadow-xl lg:scale-105 group">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Most teams choose this
            </div>
            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">Team</h3>
              <p className="text-sm text-muted-foreground min-h-[40px]">
                For Teams Who Can’t Afford Production Bugs
              </p>
            </div>
            <div className="mb-8 flex items-baseline gap-1">
              <span className="text-4xl font-bold">
                ${isAnnual ? "54" : "60"}
              </span>
              <span className="text-sm text-muted-foreground font-medium">
                / user / month
              </span>
            </div>

            <Link
              href="https://app.walnutai.ai/signup"
              className="w-full mb-8 inline-flex justify-center items-center rounded-lg bg-orange-500 text-white hover:bg-orange-600 px-4 py-2.5 text-sm font-semibold transition-all"
            >
              Start Team Trial
            </Link>

            <div className="flex flex-col gap-4 flex-grow text-sm">
              <p className="font-medium text-foreground">
                Key Outcomes You'll Achieve:
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex gap-3">
                  <Check className="h-5 w-5 text-orange-500 shrink-0" />
                  <span className="text-muted-foreground">
                    Cut production defects by 80%
                  </span>
                </li>
                <li className="flex gap-3">
                  <Check className="h-5 w-5 text-orange-500 shrink-0" />
                  <span className="text-muted-foreground">
                    95%+ requirements coverage
                  </span>
                </li>
                <li className="flex gap-3">
                  <Check className="h-5 w-5 text-orange-500 shrink-0" />
                  <span className="text-muted-foreground">Ship 2x faster</span>
                </li>
              </ul>
              <div className="mt-auto pt-6 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  Teams on this plan ship an average of 2.3x more features per
                  quarter while reducing bugs by 73%.
                </p>
              </div>
            </div>
          </div>

          {/* Enterprise */}
          <div className="rounded-2xl border border-border bg-card p-8 flex flex-col relative transition-all duration-300 hover:shadow-xl hover:border-orange-500/20 group">
            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">Enterprise</h3>
              <p className="text-sm text-muted-foreground min-h-[40px]">
                For Organizations Where Failure Isn't an Option
              </p>
            </div>
            <div className="mb-8">
              <span className="text-4xl font-bold">Custom</span>
            </div>

            <Link
              href="/contact"
              className="w-full mb-8 inline-flex justify-center items-center rounded-lg bg-foreground text-background hover:bg-foreground/90 px-4 py-2.5 text-sm font-semibold transition-all"
            >
              Talk to Us
            </Link>

            <div className="flex flex-col gap-4 flex-grow text-sm">
              <p className="font-medium text-foreground">
                Key Outcomes You'll Achieve:
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex gap-3">
                  <Check className="h-5 w-5 text-orange-500 shrink-0" />
                  <span className="text-muted-foreground">
                    Zero-downtime deployments
                  </span>
                </li>
                <li className="flex gap-3">
                  <Check className="h-5 w-5 text-orange-500 shrink-0" />
                  <span className="text-muted-foreground">
                    Complete audit compliance
                  </span>
                </li>
                <li className="flex gap-3">
                  <Check className="h-5 w-5 text-orange-500 shrink-0" />
                  <span className="text-muted-foreground">
                    10x scale efficiency
                  </span>
                </li>
              </ul>
              <div className="mt-auto pt-6 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  Our dedicated support team works with you to define and
                  achieve specific quality metrics within 90 days.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* AutoBot Add-on */}
        <div className="mb-24 rounded-3xl overflow-hidden border border-orange-500/30 bg-gradient-to-r from-orange-500/10 via-background to-orange-500/5 relative">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
          <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-center gap-10">
            <div className="md:w-1/3">
              <div className="inline-block px-3 py-1 bg-orange-500 text-white text-xs font-bold rounded-full mb-4 uppercase tracking-wide">
                Add-On
              </div>
              <h2 className="text-3xl font-bold mb-4">AutoBot</h2>
              <p className="text-xl font-medium text-muted-foreground mb-2">
                Custom Pricing
              </p>
              <p className="text-sm text-muted-foreground">
                Available across all licenses
              </p>
            </div>
            <div className="md:w-2/3 flex flex-col gap-6">
              <p className="text-lg text-foreground font-medium">
                AutoBot helps you go from an idea to a fully built application,
                while keeping everything in sync - requirements, development,
                and test cases - so nothing gets missed.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-muted-foreground">
                <div className="flex gap-2 items-start">
                  <Check className="h-5 w-5 text-orange-500 shrink-0" /> Builds
                  a complete application from your input or idea
                </div>
                <div className="flex gap-2 items-start">
                  <Check className="h-5 w-5 text-orange-500 shrink-0" /> Creates
                  and keeps requirements up to date automatically
                </div>
                <div className="flex gap-2 items-start">
                  <Check className="h-5 w-5 text-orange-500 shrink-0" />{" "}
                  Generates test cases alongside the application
                </div>
                <div className="flex gap-2 items-start">
                  <Check className="h-5 w-5 text-orange-500 shrink-0" /> Keeps
                  requirements, code, and test cases aligned at all times
                </div>
                <div className="flex gap-2 items-start">
                  <Check className="h-5 w-5 text-orange-500 shrink-0" />{" "}
                  Identifies and reduces gaps across the entire flow
                </div>
                <div className="flex gap-2 items-start">
                  <Check className="h-5 w-5 text-orange-500 shrink-0" />{" "}
                  Reflects any changes across all parts without manual effort
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Comparison */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Feature Comparison</h2>
            <p className="text-muted-foreground">
              Find the perfect fit for your team's workflow
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="py-4 px-6 border-b border-border font-semibold text-foreground w-1/3">
                    Feature
                  </th>
                  <th className="py-4 px-6 border-b border-border font-semibold text-foreground text-center">
                    Free Trial
                  </th>
                  <th className="py-4 px-6 border-b border-border font-semibold text-foreground text-center">
                    Explorer
                  </th>
                  <th className="py-4 px-6 border-b border-border font-semibold text-foreground text-center">
                    Team
                  </th>
                  <th className="py-4 px-6 border-b border-border font-semibold text-foreground text-center">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {FEATURES_COMPARE.map((feature, i) => (
                  <tr key={i} className="hover:bg-muted/50 transition-colors">
                    <td className="py-4 px-6 border-b border-border font-medium text-foreground">
                      {feature.name}
                    </td>

                    {/* Free Column */}
                    <td className="py-4 px-6 border-b border-border text-center text-muted-foreground">
                      {typeof feature.free === "boolean" ? (
                        feature.free ? (
                          <Check className="mx-auto h-5 w-5 text-foreground" />
                        ) : (
                          <span className="text-muted-foreground/30">-</span>
                        )
                      ) : (
                        feature.free
                      )}
                    </td>

                    {/* Explorer Column */}
                    <td className="py-4 px-6 border-b border-border text-center text-muted-foreground">
                      {typeof feature.explorer === "boolean" ? (
                        feature.explorer ? (
                          <Check className="mx-auto h-5 w-5 text-foreground" />
                        ) : (
                          <span className="text-muted-foreground/30">-</span>
                        )
                      ) : (
                        feature.explorer
                      )}
                    </td>

                    {/* Team Column */}
                    <td className="py-4 px-6 border-b border-border text-center text-muted-foreground">
                      {typeof feature.team === "boolean" ? (
                        feature.team ? (
                          <Check className="mx-auto h-5 w-5 text-foreground" />
                        ) : (
                          <span className="text-muted-foreground/30">-</span>
                        )
                      ) : (
                        feature.team
                      )}
                    </td>

                    {/* Enterprise Column */}
                    <td className="py-4 px-6 border-b border-border text-center text-muted-foreground">
                      {typeof feature.enterprise === "boolean" ? (
                        feature.enterprise ? (
                          <Check className="mx-auto h-5 w-5 text-foreground" />
                        ) : (
                          <span className="text-muted-foreground/30">-</span>
                        )
                      ) : (
                        feature.enterprise
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="border-t border-border">
            {FAQS.map((faq, index) => (
              <FaqItem
                key={index}
                question={faq.question}
                answer={faq.answer}
              />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-muted/30 rounded-3xl p-12 border border-border relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
            <Sparkles className="w-64 h-64 text-orange-500" />
          </div>
          <h2 className="text-3xl font-bold mb-4 relative z-10">
            Ready to Ship With Confidence?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 relative z-10">
            Start your 14-day free trial today. No credit card required.
          </p>
          <Link
            href="https://app.walnutai.ai/signup"
            className="relative z-10 inline-flex items-center gap-2 justify-center rounded-lg bg-orange-500 text-white hover:bg-orange-600 px-8 py-4 text-base font-semibold transition-all hover:gap-3 hover:shadow-lg"
          >
            Get Started Free <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </main>
  );
}
